interface Stat {
  value: string
  label: string
}

const stats: Stat[] = [
  { value: '12', label: 'Years of Experience' },
  { value: '23', label: 'Operation per year' },
  { value: '345', label: 'Hours in operation cabinet' },
  { value: '723', label: 'Cured Patients' },
]

export default function Stats() {
  return (
    <section className="py-16 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-10">Proven Experience</h2>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-5xl font-bold text-gray-900 leading-none mb-2">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
