function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold mb-6 text-blue-600">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using this alumni network platform, you accept and agree to be bound by these Terms of Service.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">2. User Accounts</h2>
            <p>You are responsible for:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>Providing accurate and truthful information</li>
              <li>Updating your profile information as needed</li>
              <li>All activities that occur under your account</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">3. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Post false, misleading, or defamatory information</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Use the platform for spam or unauthorized commercial purposes</li>
              <li>Attempt to gain unauthorized access to the platform or user data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">4. Content Ownership</h2>
            <p>You retain ownership of the content you post. By posting content, you grant us a license to display and distribute it within the platform.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">5. Account Termination</h2>
            <p>We reserve the right to suspend or terminate accounts that violate these terms or engage in harmful behavior.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">6. Disclaimer</h2>
            <p>The platform is provided "as is" without warranties of any kind. We are not responsible for the accuracy of user-provided information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">7. Contact</h2>
            <p>For questions about these terms, contact us at: <strong>legal@yourplatform.com</strong></p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default TermsOfService