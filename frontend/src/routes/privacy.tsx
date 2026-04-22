import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — LocalMart" },
      { name: "description", content: "How LocalMart collects, uses, and protects your data." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
      <header className="mb-10">
        <h1 className="text-5xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground mt-2">Last updated: April 1, 2026</p>
      </header>

      <article className="glass rounded-3xl p-8 sm:p-10 space-y-6 text-foreground/90">
        <section>
          <h2 className="text-xl font-bold">What we collect</h2>
          <ul className="text-sm text-muted-foreground leading-relaxed list-disc list-inside mt-2 space-y-1">
            <li>Your name, email, campus, and city when you sign up.</li>
            <li>Listings you post, including photos and descriptions.</li>
            <li>Messages exchanged with other users (stored to support the chat feature).</li>
            <li>Reviews and ratings tied to your account.</li>
            <li>Basic device and usage analytics (page views, browser type) — anonymized.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold">How we use it</h2>
          <ul className="text-sm text-muted-foreground leading-relaxed list-disc list-inside mt-2 space-y-1">
            <li>To run the marketplace: showing your listings, enabling chat, computing ratings.</li>
            <li>To keep the platform safe: detecting fraud, scams, and policy violations.</li>
            <li>To improve the product: understanding which features work and which don't.</li>
            <li>To send essential transactional emails (signup confirmation, password reset).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold">What we don't do</h2>
          <ul className="text-sm text-muted-foreground leading-relaxed list-disc list-inside mt-2 space-y-1">
            <li>We don't sell your data to advertisers. Ever.</li>
            <li>We don't show third-party ads.</li>
            <li>We don't share chat content with anyone except you and your conversation partner.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold">Your rights</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            You can edit, export, or delete your data at any time from your profile settings. Account deletion
            is permanent and removes all your listings, messages, and reviews within 30 days.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">Cookies</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We use a single first-party cookie to keep you logged in. We do not use any third-party tracking cookies.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">Contact</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Privacy questions? Email <a href="mailto:privacy@localmart.app" className="text-primary hover:underline">privacy@localmart.app</a>.
            We respond within 7 days.
          </p>
        </section>
      </article>
    </div>
  );
}
