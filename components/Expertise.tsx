interface Credential {
  title: string
  description: string
  type: 'diploma' | 'certificate' | 'license'
}

const credentials: Credential[] = [
  {
    title: 'Diploma',
    description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    type: 'diploma',
  },
  {
    title: 'Certificate',
    description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    type: 'certificate',
  },
  {
    title: 'License',
    description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    type: 'license',
  },
  {
    title: 'Certificate',
    description: 'Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    type: 'certificate',
  },
]

function CredentialIcon({ type }: { type: Credential['type'] }) {
  if (type === 'diploma') {
    return (
      <div className="w-12 h-12 rounded-full bg-red-50 border-2 border-red-200 flex items-center justify-center shrink-0">
        <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
        </svg>
      </div>
    )
  }
  if (type === 'license') {
    return (
      <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center shrink-0">
        <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
        </svg>
      </div>
    )
  }
  return (
    <div className="w-12 h-12 rounded-full bg-primary-50 border-2 border-primary-200 flex items-center justify-center shrink-0">
      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    </div>
  )
}

export default function Expertise() {
  return (
    <section id="expertise" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="section-title">Our Expertise on Your Side</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {credentials.map((cred, i) => (
            <div key={i} className="card p-5 flex items-start gap-4">
              <CredentialIcon type={cred.type} />
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">{cred.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{cred.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <a href="#certifications" className="btn-primary px-8">
            Explore
          </a>
        </div>
      </div>
    </section>
  )
}
