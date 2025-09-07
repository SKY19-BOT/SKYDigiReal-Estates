import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white text-gray-800">
      {/* Header */}
      <header className="text-center py-12">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-indigo-700"
        >
          🌐 Digital Identity & Websites for Everyone
        </motion.h1>
        <p className="mt-4 text-lg text-gray-600">
          🚀 Build Your Online Presence, Starting at Just $5
        </p>
      </header>

      {/* Services */}
      <section className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-lg p-6">
          <CardContent>
            <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
              💼 What We Offer
            </h2>
            <ul className="space-y-3">
              {[
                "One-Page Portfolio Website",
                "Full Website Design & Management",
                "Websites with Subdomain – Only $5 (Lifetime)",
                "Domain Buying & Selling",
                "Logos & Custom Templates",
                "Newsletter Websites (Subdomain: $5, Domain: extra cost)",
              ].map((item, i) => (
                <li key={i} className="flex items-start space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-lg p-6">
          <CardContent>
            <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
              💰 Transparent Pricing
            </h2>
            <p className="mb-3">
              - Service Fee (my cost) + Real Price (domain, subscription, etc.)
            </p>
            <p className="mb-3">
              - Every payment proof shared with you — <b>no commission added</b>.
            </p>
            <h2 className="text-2xl font-semibold text-indigo-600 mb-4">
              🌟 Why Choose Us?
            </h2>
            <ul className="space-y-2">
              <li>✔️ Simple, affordable, and beginner-friendly</li>
              <li>✔️ Clear communication & transparency</li>
              <li>✔️ Perfect for freelancers, creators & small businesses</li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* CTA */}
      <section className="text-center py-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-indigo-700 mb-6"
        >
          📩 Get Started Today
        </motion.h2>
        <p className="mb-6 text-lg text-gray-600">
          👉 Just $5 can get you online with your own blog, store, or portfolio.
          <br />👉 Let’s build your digital identity together!
        </p>
        <a href="https://linktr.ee/skyforge1" target="_blank" rel="noopener noreferrer">
          <Button size="lg" className="rounded-2xl bg-indigo-600 hover:bg-indigo-700">
            Start Now
        </Button>
      </section>
    </div>
  );
}
