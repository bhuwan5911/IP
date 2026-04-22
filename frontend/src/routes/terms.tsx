import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — LocalMart" },
      { name: "description", content: "The terms that govern your use of LocalMart." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16">
      <header className="mb-10">
        <h1 className="text-5xl font-bold">Terms of Service</h1>
        <p className="text-sm text-muted-foreground mt-2">Last updated: April 1, 2026</p>
      </header>

      <article className="glass rounded-3xl p-8 sm:p-10 prose prose-sm max-w-none space-y-6 text-foreground/90">
        <section>
          <h2 className="text-xl font-bold">1. Who we are</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            LocalMart ("we", "our") provides a peer-to-peer marketplace platform for college students in India.
            We do not buy, sell, or hold any items listed on the platform. Transactions are between users only.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">2. Eligibility</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            You must be at least 17 years old and currently enrolled (or recently graduated) from a recognized
            college or university to create an account.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">3. Your account</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            You are responsible for keeping your password secure and for all activity under your account.
            Misrepresenting your identity, campus, or items for sale may result in immediate account termination.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">4. Listings & conduct</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Listings must be accurate, legal, and relevant to a student community. Prohibited items include but
            are not limited to: weapons, drugs, alcohol, pirated content, exam answer keys, and anything illegal
            under Indian law. We reserve the right to remove any listing at our sole discretion.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">5. Payments & disputes</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All transactions occur off-platform between buyer and seller. LocalMart does not process payments and
            does not mediate disputes. Inspect items before paying. We strongly recommend in-person meetings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">6. Limitation of liability</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            LocalMart is provided "as is". We are not liable for any loss arising from a transaction, a user
            interaction, or a service outage. Use the platform at your own discretion.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">7. Termination</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We may suspend or terminate accounts that violate these terms or harm the community. You may delete
            your account at any time from your profile settings.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">8. Changes to these terms</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            We may update these terms from time to time. We'll notify active users by email of material changes
            at least 14 days in advance.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold">9. Contact</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Questions? Email <a href="mailto:legal@localmart.app" className="text-primary hover:underline">legal@localmart.app</a>.
          </p>
        </section>
      </article>
    </div>
  );
}
