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

export function projectEnquiryMethods(serviceTitle: string) {
  const message = `Hello Abdulrahman, I would like to discuss ${serviceTitle.toLowerCase()}.\n\nProject location:\nCurrent stage:\nHelp needed:`
  return contactMethods.map((method) => ({
    ...method,
    href: method.label === 'Email'
      ? `${method.href}?subject=${encodeURIComponent(serviceTitle)}&body=${encodeURIComponent(message)}`
      : method.label === 'WhatsApp'
        ? `${method.href}?text=${encodeURIComponent(message)}`
        : method.href,
  }))
}
