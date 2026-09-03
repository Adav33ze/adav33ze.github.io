import contactData from '../data/contact.json'

export const contact = {
  email: contactData.email.trim(),
  whatsappNumber: contactData.whatsappNumber.replace(/\D/g, ''),
  telegramUsername: contactData.telegramUsername.trim().replace(/^@/, ''),
}

export const contactMethods = [
  contact.whatsappNumber
    ? { label: 'WhatsApp', href: `https://wa.me/${contact.whatsappNumber}` }
    : null,
  contact.telegramUsername
    ? { label: 'Telegram', href: `https://t.me/${contact.telegramUsername}` }
    : null,
  contact.email ? { label: 'Email', href: `mailto:${contact.email}` } : null,
].filter((method): method is { label: string; href: string } => method !== null)
