import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

function ContactSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <p className="font-mono text-sm text-lime-400">
          03 / CONTACT
        </p>

        <h1 className="mt-4 text-4xl font-bold">
          Let's connect.
        </h1>

        <p className="mt-4 text-zinc-400">
          Have a question or want to know more about my projects?
          Send me a message.
        </p>

        <Card className="mt-10">
          <form className="space-y-5">
            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Name
              </label>

              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-lime-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Email
              </label>

              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-lime-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-400">
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-950 px-4 py-3 outline-none transition focus:border-lime-400"
              />
            </div>

            <Button type="submit">Send Message →</Button>
          </form>
        </Card>
      </div>
    </section>
  );
}

export default ContactSection;