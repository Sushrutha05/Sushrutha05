import emailjs from '@emailjs/browser';
import { siteConfig } from '../data/siteConfig';

const RATE_LIMIT_KEY = 'contact_form_last_submission';
const RATE_LIMIT_MS = 2 * 60 * 1000; // 2 minutes
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const stripControlChars = (str) =>
    Array.from(str)
        .filter((ch) => {
            const code = ch.charCodeAt(0);
            return code === 9 || code === 10 || code === 13 || (code >= 32 && code !== 127);
        })
        .join('');

class EmailService {
    constructor() {
        this.serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_c9q75w2';
        this.templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_kgf00lj';
        this.publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'RWVW5Ucp6OD6wT7nR';
        this.isInitialized = false;
        this.initialize();
    }

    async initialize() {
        if (!this.publicKey) return false;
        try {
            emailjs.init(this.publicKey);
            this.isInitialized = true;
            return true;
        } catch (error) {
            console.error('Failed to initialize EmailJS:', error);
            return false;
        }
    }

    checkRateLimit() {
        try {
            if (typeof window === 'undefined' || !window.localStorage) {
                return { allowed: true, remainingSeconds: 0 };
            }
            const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
            if (!raw) return { allowed: true, remainingSeconds: 0 };

            const lastSubmission = Number.parseInt(raw, 10);
            if (!Number.isFinite(lastSubmission)) {
                return { allowed: true, remainingSeconds: 0 };
            }

            const elapsed = Date.now() - lastSubmission;
            if (elapsed >= 0 && elapsed < RATE_LIMIT_MS) {
                const remainingSeconds = Math.ceil((RATE_LIMIT_MS - elapsed) / 1000);
                return { allowed: false, remainingSeconds };
            }
            return { allowed: true, remainingSeconds: 0 };
        } catch {
            return { allowed: true, remainingSeconds: 0 };
        }
    }

    recordSubmission() {
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                window.localStorage.setItem(RATE_LIMIT_KEY, Date.now().toString());
            }
        } catch {
            // Ignore storage errors in restricted browsing contexts
        }
    }

    validateFormData(formData) {
        const errors = {};
        const name = (formData.name || '').trim();
        const email = (formData.email || '').trim();
        const subject = (formData.subject || '').trim();
        const message = (formData.message || '').trim();

        if (name.length < 2) {
            errors.name = 'Name must be at least 2 characters long.';
        } else if (name.length > 100) {
            errors.name = 'Name must be less than 100 characters.';
        }

        if (!email || !this.isValidEmail(email)) {
            errors.email = 'Please enter a valid email address.';
        } else if (email.length > 254) {
            errors.email = 'Email address is too long.';
        }

        if (subject && subject.length < 5) {
            errors.subject = 'Subject must be at least 5 characters (or leave blank for default).';
        } else if (subject.length > 200) {
            errors.subject = 'Subject must be less than 200 characters.';
        }

        if (message.length < 10) {
            errors.message = 'Message must be at least 10 characters long.';
        } else if (message.length > 2000) {
            errors.message = 'Message must be less than 2000 characters.';
        }

        const firstMessage = Object.values(errors)[0] || 'Valid';
        return {
            isValid: Object.keys(errors).length === 0,
            message: firstMessage,
            errors,
        };
    }

    isValidEmail(email) {
        return EMAIL_REGEX.test(email);
    }

    sanitizeSingleLine(input, maxLength = 200) {
        return this.sanitizeInput(input, maxLength).replace(/[\r\n]+/g, ' ');
    }

    sanitizeInput(input, maxLength = 2000) {
        if (typeof input !== 'string') return '';
        return stripControlChars(input.trim())
            .replace(/[<>]/g, '')
            .replace(/javascript:/gi, '')
            .replace(/on\w+=/gi, '')
            .substring(0, maxLength);
    }

    async sendEmail(formData) {
        const directEmail = siteConfig.contact.email;

        try {
            // Silently reject honeypot spam submissions without spending EmailJS quota
            if (formData.website && formData.website.trim().length > 0) {
                return {
                    success: false,
                    message: 'Unable to process submission.',
                };
            }

            const rateLimit = this.checkRateLimit();
            if (!rateLimit.allowed) {
                const waitText = rateLimit.remainingSeconds >= 60
                    ? `${Math.ceil(rateLimit.remainingSeconds / 60)} minute(s)`
                    : `${rateLimit.remainingSeconds} second(s)`;
                return {
                    success: false,
                    rateLimited: true,
                    message: `Please wait ${waitText} before sending another message, or email ${directEmail} directly.`,
                };
            }

            const validationResult = this.validateFormData(formData);
            if (!validationResult.isValid) {
                return {
                    success: false,
                    message: validationResult.message,
                    errors: validationResult.errors,
                };
            }

            if (!this.isInitialized) {
                const ok = await this.initialize();
                if (!ok) {
                    return {
                        success: false,
                        message: `Email service is unavailable. Please reach out directly at ${directEmail}.`,
                    };
                }
            }

            const safeName = this.sanitizeSingleLine(formData.name, 100);
            const safeEmail = this.sanitizeSingleLine(formData.email, 254);
            const rawSubject = (formData.subject || '').trim() || `Portfolio inquiry from ${safeName}`;
            const safeSubject = this.sanitizeSingleLine(rawSubject, 200);
            const safeMessage = this.sanitizeInput(formData.message, 2000);

            const templateParams = {
                from_name: safeName,
                from_email: safeEmail,
                subject: safeSubject,
                message: safeMessage,
                reply_to: safeEmail,
                timestamp: new Date().toLocaleString(),
            };

            const response = await emailjs.send(
                this.serviceId,
                this.templateId,
                templateParams,
                this.publicKey
            );

            this.recordSubmission();

            return {
                success: true,
                message: "Message sent successfully! I'll get back to you soon.",
                response,
            };
        } catch (error) {
            console.error('Failed to send email:', error);
            let errorMessage = `Failed to send message. Please try again or email ${directEmail} directly.`;

            if (error?.text) {
                if (error.text.includes('Invalid grant') || error.text.includes('reconnect')) {
                    errorMessage = `Email service is temporarily disconnected. Please reach out directly at ${directEmail}.`;
                } else {
                    switch (error.text) {
                        case 'The service is not available':
                            errorMessage = 'Email service is temporarily unavailable. Please try again later.';
                            break;
                        case 'Template not found':
                        case 'Invalid public key':
                            errorMessage = `Email service configuration error. Please use direct email (${directEmail}).`;
                            break;
                        default:
                            errorMessage = `Email service error: ${error.text}`;
                    }
                }
            } else if (error?.message) {
                errorMessage = error.message;
            }

            return {
                success: false,
                message: errorMessage,
                error,
            };
        }
    }
}

export const emailService = new EmailService();
export default emailService;
