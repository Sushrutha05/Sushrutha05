import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { emailService } from '../../../services/emailService';
import { siteConfig } from '../../../data/siteConfig';

const INITIAL_FORM_DATA = {
    name: '',
    email: '',
    subject: '',
    message: '',
    website: '', // Honeypot field
};

export const ContactForm = () => {
    const [formData, setFormData] = useState(INITIAL_FORM_DATA);
    const [fieldErrors, setFieldErrors] = useState({});
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
    const [statusMessage, setStatusMessage] = useState('');
    const successTimerRef = useRef(null);

    const isSending = status === 'sending';
    const directEmail = siteConfig.contact.email;

    useEffect(() => {
        return () => {
            if (successTimerRef.current) {
                clearTimeout(successTimerRef.current);
            }
        };
    }, []);

    const clearSuccessTimer = () => {
        if (successTimerRef.current) {
            clearTimeout(successTimerRef.current);
            successTimerRef.current = null;
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        const nextFormData = { ...formData, [name]: value };
        setFormData(nextFormData);

        if (fieldErrors[name]) {
            const { errors } = emailService.validateFormData(nextFormData);
            setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }));
        }
    };

    const handleBlur = (e) => {
        const { name } = e.target;
        if (name === 'website') return;
        const { errors } = emailService.validateFormData(formData);
        setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSending) return;

        clearSuccessTimer();
        setStatusMessage('');

        // If honeypot was populated by a bot, short-circuit cleanly via emailService
        if (!formData.website) {
            const validation = emailService.validateFormData(formData);
            if (!validation.isValid) {
                setFieldErrors(validation.errors);
                setStatus('error');
                setStatusMessage(validation.message);
                return;
            }
        }

        setFieldErrors({});
        setStatus('sending');

        const result = await emailService.sendEmail(formData);

        if (result.success) {
            setStatus('success');
            setStatusMessage(result.message);
            setFormData(INITIAL_FORM_DATA);
            setFieldErrors({});
            successTimerRef.current = setTimeout(() => {
                setStatus('idle');
                setStatusMessage('');
            }, 5000);
        } else {
            setStatus('error');
            setStatusMessage(result.message || 'Failed to send message. Please reach out directly via email.');
            if (result.errors) {
                setFieldErrors(result.errors);
            }
        }
    };

    const inputBaseClass =
        'w-full px-4 py-3.5 bg-[#FAFAF8] dark:bg-[#1C1C19] rounded-none border text-[#111111] dark:text-[#E8E6DF] placeholder:text-[#5E5E5A]/60 dark:placeholder:text-[#A09D94]/50 focus:outline-none focus:ring-0 transition-colors font-sans text-sm disabled:opacity-60';

    const getInputClass = (fieldName) =>
        `${inputBaseClass} ${
            fieldErrors[fieldName]
                ? 'border-[#ba1a1a] focus:border-[#ba1a1a]'
                : 'border-[#D0CFC8] dark:border-[#2D2D29] focus:border-[#111111] dark:focus:border-[#E8E6DF]'
        }`;

    return (
        <div className="lg:col-span-7 flex flex-col space-y-6 lg:border-l lg:border-[#D0CFC8] dark:lg:border-[#2D2D29] lg:pl-10">
            <div className="pb-3 border-b border-[#D0CFC8] dark:border-[#2D2D29]">
                <span className="font-mono text-xs uppercase tracking-widest text-[#5E5E5A] dark:text-[#A09D94]">
                    SEND A MESSAGE
                </span>
            </div>

            <form className="space-y-4" noValidate onSubmit={handleSubmit}>
                {/* Honeypot anti-spam trap */}
                <div className="sr-only" aria-hidden="true">
                    <label htmlFor="user-website">Leave this field empty</label>
                    <input
                        autoComplete="off"
                        id="user-website"
                        name="website"
                        tabIndex={-1}
                        type="text"
                        value={formData.website}
                        onChange={handleChange}
                    />
                </div>

                {/* Name Field */}
                <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94]" htmlFor="user-name">
                        Your Name <span className="text-[#111111] dark:text-[#E8E6DF]">*</span>
                    </label>
                    <input
                        aria-describedby={fieldErrors.name ? 'user-name-error' : undefined}
                        aria-invalid={Boolean(fieldErrors.name)}
                        autoComplete="name"
                        className={getInputClass('name')}
                        disabled={isSending}
                        id="user-name"
                        maxLength={100}
                        minLength={2}
                        name="name"
                        placeholder="Alex Chen"
                        required
                        type="text"
                        value={formData.name}
                        onBlur={handleBlur}
                        onChange={handleChange}
                    />
                    {fieldErrors.name && (
                        <p className="font-mono text-xs text-[#ba1a1a]" id="user-name-error">
                            {fieldErrors.name}
                        </p>
                    )}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94]" htmlFor="user-email">
                        Your Email <span className="text-[#111111] dark:text-[#E8E6DF]">*</span>
                    </label>
                    <input
                        aria-describedby={fieldErrors.email ? 'user-email-error' : undefined}
                        aria-invalid={Boolean(fieldErrors.email)}
                        autoComplete="email"
                        className={getInputClass('email')}
                        disabled={isSending}
                        id="user-email"
                        maxLength={254}
                        name="email"
                        placeholder="alex@example.com"
                        required
                        type="email"
                        value={formData.email}
                        onBlur={handleBlur}
                        onChange={handleChange}
                    />
                    {fieldErrors.email && (
                        <p className="font-mono text-xs text-[#ba1a1a]" id="user-email-error">
                            {fieldErrors.email}
                        </p>
                    )}
                </div>

                {/* Subject Field */}
                <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94]" htmlFor="user-subject">
                        Subject
                    </label>
                    <input
                        aria-describedby={fieldErrors.subject ? 'user-subject-error' : undefined}
                        aria-invalid={Boolean(fieldErrors.subject)}
                        className={getInputClass('subject')}
                        disabled={isSending}
                        id="user-subject"
                        maxLength={200}
                        name="subject"
                        placeholder="Systems Engineering / Full-time Role"
                        type="text"
                        value={formData.subject}
                        onBlur={handleBlur}
                        onChange={handleChange}
                    />
                    {fieldErrors.subject && (
                        <p className="font-mono text-xs text-[#ba1a1a]" id="user-subject-error">
                            {fieldErrors.subject}
                        </p>
                    )}
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-4">
                        <label className="block font-mono text-xs uppercase tracking-wider text-[#5E5E5A] dark:text-[#A09D94]" htmlFor="user-message">
                            Message <span className="text-[#111111] dark:text-[#E8E6DF]">*</span>
                        </label>
                        <span className="font-mono text-[11px] text-[#5E5E5A] dark:text-[#A09D94]">
                            {formData.message.length}/2000
                        </span>
                    </div>
                    <textarea
                        aria-describedby={fieldErrors.message ? 'user-message-error' : undefined}
                        aria-invalid={Boolean(fieldErrors.message)}
                        className={`${getInputClass('message')} leading-relaxed resize-y`}
                        disabled={isSending}
                        id="user-message"
                        maxLength={2000}
                        minLength={10}
                        name="message"
                        placeholder="Provide context regarding the project, role expectations, or technical questions."
                        required
                        rows={5}
                        value={formData.message}
                        onBlur={handleBlur}
                        onChange={handleChange}
                    />
                    {fieldErrors.message && (
                        <p className="font-mono text-xs text-[#ba1a1a]" id="user-message-error">
                            {fieldErrors.message}
                        </p>
                    )}
                </div>

                {/* Success Banner */}
                {status === 'success' && (
                    <div
                        aria-live="polite"
                        className="p-4 bg-[#FAFAF8] dark:bg-[#1C1C19] border border-[#111111] dark:border-[#8F967D] flex items-start justify-between gap-3"
                        role="status"
                    >
                        <div className="flex items-start gap-3">
                            <CheckCircle2 size={18} className="text-[#111111] dark:text-[#8F967D] shrink-0 mt-0.5" aria-hidden="true" />
                            <div className="font-sans text-sm text-[#111111] dark:text-[#E8E6DF]">
                                <span className="font-semibold">Message sent.</span>{' '}
                                {statusMessage || 'Thank you for reaching out; I will reply shortly.'}
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                clearSuccessTimer();
                                setStatus('idle');
                            }}
                            aria-label="Dismiss success notification"
                            className="text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] cursor-pointer"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>
                )}

                {/* Error Banner */}
                {status === 'error' && (
                    <div
                        className="p-4 bg-[#FAFAF8] dark:bg-[#1C1C19] border border-[#ba1a1a] flex items-start justify-between gap-3"
                        role="alert"
                    >
                        <div className="flex items-start gap-3">
                            <AlertCircle size={18} className="text-[#ba1a1a] shrink-0 mt-0.5" aria-hidden="true" />
                            <div className="font-sans text-sm text-[#ba1a1a] space-y-1">
                                <div>{statusMessage}</div>
                                <div className="text-xs text-[#5E5E5A] dark:text-[#A09D94]">
                                    Direct fallback:{' '}
                                    <a
                                        href={`mailto:${directEmail}`}
                                        className="font-mono underline text-[#111111] dark:text-[#E8E6DF] hover:text-[#6B705C] dark:hover:text-[#8F967D]"
                                    >
                                        {directEmail}
                                    </a>
                                </div>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={() => setStatus('idle')}
                            aria-label="Dismiss error notification"
                            className="text-[#5E5E5A] dark:text-[#A09D94] hover:text-[#111111] dark:hover:text-[#E8E6DF] cursor-pointer"
                        >
                            <X size={16} aria-hidden="true" />
                        </button>
                    </div>
                )}

                {/* Submit Button & Routing Note */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                        className="group inline-flex items-center justify-center gap-3 px-8 py-3.5 bg-[#111111] dark:bg-[#E8E6DF] text-[#FAFAF8] dark:text-[#131311] text-xs font-bold uppercase tracking-widest hover:bg-[#6B705C] dark:hover:bg-[#8F967D] transition-all disabled:opacity-60 cursor-pointer"
                        disabled={isSending}
                        type="submit"
                    >
                        <span>{isSending ? 'SENDING...' : 'SEND MESSAGE'}</span>
                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </button>
                    <span className="font-mono text-xs text-[#5E5E5A] dark:text-[#A09D94]">
                        Messages route directly to my personal inbox.
                    </span>
                </div>
            </form>
        </div>
    );
};

export default ContactForm;
