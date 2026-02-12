import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Newsletter from '../sections/Newsletter';

export default function ContactPage() {
    const { t } = useTranslation();

    return (
        <div>
            {/* Header */}
            <div className="bg-[#f5f3ef] py-16 md:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-light mb-4" style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}>
                        {t('contact.title')}
                    </h1>
                    <p className="text-[#6b6b6b] max-w-2xl mx-auto">
                        {t('contact.subtitle')}
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <h2 className="text-2xl font-light mb-8" style={{ fontFamily: 'Cormorant Garamond, Noto Serif SC, serif' }}>
                            {t('contact.message_title')}
                        </h2>
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#c9a86c]/10 flex items-center justify-center shrink-0">
                                    <MapPin className="w-6 h-6 text-[#c9a86c]" />
                                </div>
                                <div>
                                    <h3 className="font-medium mb-1">{t('contact.address_label')}</h3>
                                    <p className="text-sm text-[#6b6b6b]">{t('footer.address')}</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#c9a86c]/10 flex items-center justify-center shrink-0">
                                    <Phone className="w-6 h-6 text-[#c9a86c]" />
                                </div>
                                <div>
                                    <h3 className="font-medium mb-1">{t('contact.phone_label')}</h3>
                                    <p className="text-sm text-[#6b6b6b]">400-888-8888</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#c9a86c]/10 flex items-center justify-center shrink-0">
                                    <Mail className="w-6 h-6 text-[#c9a86c]" />
                                </div>
                                <div>
                                    <h3 className="font-medium mb-1">{t('contact.email_label')}</h3>
                                    <p className="text-sm text-[#6b6b6b]">Frank1900T@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-[#c9a86c]/10 flex items-center justify-center shrink-0">
                                    <Clock className="w-6 h-6 text-[#c9a86c]" />
                                </div>
                                <div>
                                    <h3 className="font-medium mb-1">{t('contact.hours_label')}</h3>
                                    <p className="text-sm text-[#6b6b6b]">{t('contact.hours_value')}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 border border-[#e5e5e5]">
                        <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert(t('contact.form.submitted', 'Message sent!')); }}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2">{t('contact.form.name')}</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-[#faf9f7] border-none focus:ring-1 focus:ring-[#c9a86c] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2">{t('contact.form.email')}</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-[#faf9f7] border-none focus:ring-1 focus:ring-[#c9a86c] outline-none text-sm"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2">{t('contact.form.subject')}</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 bg-[#faf9f7] border-none focus:ring-1 focus:ring-[#c9a86c] outline-none text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-[#6b6b6b] mb-2">{t('contact.form.message')}</label>
                                <textarea
                                    rows={4}
                                    className="w-full px-4 py-3 bg-[#faf9f7] border-none focus:ring-1 focus:ring-[#c9a86c] outline-none text-sm resize-none"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 bg-[#1a1a1a] text-white text-sm uppercase tracking-widest hover:bg-[#c9a86c] transition-colors flex items-center justify-center gap-2"
                            >
                                {t('contact.form.submit')}
                                <Send className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <Newsletter />
        </div>
    );
}
