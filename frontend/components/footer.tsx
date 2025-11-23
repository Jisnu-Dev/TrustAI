import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-neutral-200 py-12 px-4 sm:px-6 lg:px-8 mt-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold mb-4">Trust AI</h4>
            <p className="text-sm text-neutral-600">Ethical AI for banking</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li><Link href="/" className="hover:text-primary">Features</Link></li>
              <li><Link href="/governance" className="hover:text-primary">Governance</Link></li>
              <li><Link href="/dpci" className="hover:text-primary">Compliance</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li><a href="#" className="hover:text-primary">About</a></li>
              <li><a href="#" className="hover:text-primary">Blog</a></li>
              <li><a href="#" className="hover:text-primary">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li><a href="#" className="hover:text-primary">Privacy</a></li>
              <li><a href="#" className="hover:text-primary">Terms</a></li>
              <li><a href="#" className="hover:text-primary">Compliance</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-neutral-200 pt-8 text-sm text-neutral-600 text-center">
          <p>&copy; 2025 Trust AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
