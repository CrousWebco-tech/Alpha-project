import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { siteConfig } from '../../lib/site.config'

export const metadata: Metadata = {
  title: 'Terms & Conditions — Alpha Projects',
  description: 'Terms and conditions governing quotations and work carried out by Alpha Projects.',
}

const terms = [
  {
    title: 'Acceptance of Quotation',
    body: 'All quotations issued by Alpha Projects are subject to these Terms & Conditions. Acceptance of any quotation, purchase order, or instruction to proceed with work constitutes acceptance of these terms.',
  },
  {
    title: 'Quotation Validity',
    body: 'All quotations issued by Alpha Projects are valid for 30 (thirty) calendar days from the date of issue unless otherwise stated in writing. After this period, Alpha Projects reserves the right to amend pricing, specifications, and availability.',
  },
  {
    title: 'Scope of Work',
    body: 'Any work requested outside the agreed quotation or contract scope may be treated as additional work and may be charged separately. Any variations must be approved by the client before commencement.',
  },
  {
    title: 'Pricing',
    body: 'Prices quoted are based on the information available at the time of quotation. Alpha Projects reserves the right to adjust pricing where unforeseen circumstances, changes in scope, material costs, labour costs, or regulatory requirements affect the project.',
  },
  {
    title: 'Payment Terms',
    body: 'Payment terms will be specified on the quotation or invoice. Failure to make payment by the due date may result in delays, suspension of work, or additional costs.',
  },
  {
    title: 'Ownership of Materials',
    body: 'All materials, equipment, goods, and supplies provided by Alpha Projects shall remain the sole property of Alpha Projects until payment has been received in full from the client. Alpha Projects reserves the right to recover or remove any unpaid materials, goods, or equipment from the project site where legally permissible until full payment has been made.',
  },
  {
    title: 'Project Delays',
    body: 'Alpha Projects shall not be held liable for delays caused by factors beyond its reasonable control, including but not limited to adverse weather conditions, supplier delays, labour disputes, force majeure events, site access restrictions, or delays caused by the client.',
  },
  {
    title: 'Client Responsibilities',
    body: 'The client shall provide reasonable access to the work site, ensure a safe working environment, and provide any approvals, permissions, or information required for the completion of the project.',
  },
  {
    title: 'Warranty',
    body: "Alpha Projects warrants workmanship for a reasonable period as agreed in writing. This warranty excludes damage caused by misuse, neglect, unauthorized alterations, normal wear and tear, or circumstances beyond Alpha Projects' control.",
  },
  {
    title: 'Limitation of Liability',
    body: 'To the fullest extent permitted by law, Alpha Projects shall not be liable for indirect, consequential, special, or incidental damages arising from the use of its services or products.',
  },
  {
    title: 'Cancellation',
    body: 'Should a client cancel a project after acceptance, Alpha Projects reserves the right to charge for work completed, materials ordered, administrative costs incurred, and any other reasonable expenses arising from the cancellation.',
  },
  {
    title: 'Governing Law',
    body: 'These Terms & Conditions shall be governed by and interpreted in accordance with the laws of South Africa.',
  },
  {
    title: 'Amendments',
    body: 'Alpha Projects reserves the right to amend these Terms & Conditions from time to time. Any amendments will apply to future quotations and contracts unless otherwise agreed in writing.',
  },
]

export default function TermsPage() {
  return (
    <div className="bg-alpha-navy min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-alpha-steel hover:text-alpha-green transition-alpha mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> Back to home
        </Link>

        <span className="section-label section-label--start">Legal</span>
        <h1 className="display-bold text-4xl md:text-5xl text-alpha-white mt-4 mb-3">
          Terms &amp; Conditions
        </h1>
        <p className="text-alpha-steel mb-12">
          The terms below govern all quotations and work carried out by {siteConfig.brand.name}.
        </p>

        <ol className="space-y-8">
          {terms.map((term, i) => (
            <li key={term.title} className="card-alpha p-6">
              <h2 className="font-display font-semibold uppercase tracking-wide text-lg text-alpha-white">
                <span className="text-alpha-green mr-2">{i + 1}.</span>
                {term.title}
              </h2>
              <p className="text-alpha-steel leading-relaxed mt-3">{term.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 p-6 rounded-xl bg-alpha-navy-light border border-alpha-line text-sm text-alpha-steel">
          Questions about these terms? Contact us at{' '}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="text-alpha-green hover:underline break-all"
          >
            {siteConfig.contact.email}
          </a>{' '}
          or call{' '}
          <a
            href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
            className="text-alpha-green hover:underline"
          >
            {siteConfig.contact.phone}
          </a>
          .
        </div>
      </div>
    </div>
  )
}
