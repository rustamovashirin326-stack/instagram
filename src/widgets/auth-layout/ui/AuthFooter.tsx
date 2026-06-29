const LINKS = [
  'Meta', 'Ma\'lumot', 'Blog', 'Vakansiyalar', 'Yordam', 'API',
  'Maxfiylik', 'Shartlar', 'Manzillar', 'Ommabop', 'Instagram Lite',
  'Meta AI', 'Threads', 'Meta Verified',
]

export const AuthFooter = () => (
  <footer className="mt-8 space-y-4 text-center text-xs text-gray-500">
    <div className="flex flex-wrap justify-center gap-x-3 gap-y-1">
      {LINKS.map((link) => (
        <a key={link} href="#" className="hover:underline">
          {link}
        </a>
      ))}
    </div>
    <p>© 2026 Instagram from Meta</p>
  </footer>
)
