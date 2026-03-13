function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold mb-6 text-blue-600">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last Updated: {new Date().toLocaleDateString()}</p>

        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-bold mb-3">1. Information We Collect</h2>
            <p>We collect the following personal information when you create an account and complete your profile:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Name and email address</li>
              <li>Profile photo (optional)</li>
              <li>Educational background (universities, degrees, graduation years)</li>
              <li>Professional information (current and past employment)</li>
              <li>Location and country of residence</li>
              <li>Biography and professional interests</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">2. How We Use Your Information</h2>
            <p>We use your personal information to:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Create and maintain your profile in our alumni network</li>
              <li>Connect you with other alumni and students</li>
              <li>Display your profile to other registered users</li>
              <li>Send you important updates about the platform (if you opt-in)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">3. Information Sharing</h2>
            <p>Your profile information is visible to other authenticated users of the platform. We do not sell or share your personal data with third parties for marketing purposes.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">4. Your Rights (GDPR)</h2>
            <p>Under GDPR, you have the right to:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li><strong>Access:</strong> Request a copy of your personal data</li>
              <li><strong>Rectification:</strong> Update or correct your information</li>
              <li><strong>Erasure:</strong> Request deletion of your account and data</li>
              <li><strong>Data Portability:</strong> Receive your data in a structured format</li>
              <li><strong>Withdrawal of Consent:</strong> Withdraw consent for data processing at any time</li>
            </ul>
            <p className="mt-3">To exercise these rights, please contact us at: <strong>privacy@yourplatform.com</strong></p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">5. Data Storage & Security</h2>
            <p>Your data is stored securely using Supabase with industry-standard encryption. We implement appropriate technical and organizational measures to protect your personal information.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">6. Data Retention</h2>
            <p>We retain your personal data for as long as your account is active. If you delete your account, your data will be permanently removed from our systems within 30 days.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-3">7. Contact Us</h2>
            <p>For any privacy-related questions or concerns, please contact us at:</p>
            <p className="mt-2"><strong>Email:</strong> privacy@yourplatform.com</p>
          </section>
        </div>
      </div>
    </div>
  )
}

export default PrivacyPolicy