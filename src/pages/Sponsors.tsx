import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { sponsors, sponsorshipTiers } from "@/data/sponsors";
import SponsorCard from "@/components/SponsorCard";
import SponsorshipTiers from "@/components/SponsorshipTiers";
import { Handshake, Mail } from "lucide-react";

const Sponsors = () => {
  const platinumSponsors = sponsors.filter(s => s.tier === 'platinum');
  const goldSponsors = sponsors.filter(s => s.tier === 'gold');
  const silverSponsors = sponsors.filter(s => s.tier === 'silver');
  const bronzeSponsors = sponsors.filter(s => s.tier === 'bronze');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Payment integration will be added later
    alert('Thank you for your interest! Our team will contact you shortly.');
  };

  return (
    <div className="min-h-screen pt-32 px-4 pb-20">
      <div className="container mx-auto max-w-7xl">
        <h1 className="text-5xl font-bold mb-4 text-center gradient-text animate-fade-in">
          Our Sponsors
        </h1>
        <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
          Thank you to our valued partners who make Lebanese basketball possible
        </p>

        {/* Platinum Sponsors */}
        {platinumSponsors.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Platinum Partners</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {platinumSponsors.map(sponsor => (
                <SponsorCard key={sponsor.id} sponsor={sponsor} />
              ))}
            </div>
          </section>
        )}

        {/* Gold Sponsors */}
        {goldSponsors.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Gold Partners</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {goldSponsors.map(sponsor => (
                <SponsorCard key={sponsor.id} sponsor={sponsor} />
              ))}
            </div>
          </section>
        )}

        {/* Silver Sponsors */}
        {silverSponsors.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Silver Partners</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {silverSponsors.map(sponsor => (
                <SponsorCard key={sponsor.id} sponsor={sponsor} />
              ))}
            </div>
          </section>
        )}

        {/* Bronze Sponsors */}
        {bronzeSponsors.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Bronze Partners</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {bronzeSponsors.map(sponsor => (
                <SponsorCard key={sponsor.id} sponsor={sponsor} />
              ))}
            </div>
          </section>
        )}

        {/* Become a Sponsor Section */}
        <section className="mb-16">
          <Card className="bg-gradient-to-br from-primary/5 to-secondary/5">
            <CardContent className="pt-12 pb-12 text-center">
              <Handshake className="w-16 h-16 mx-auto mb-6 text-primary" />
              <h2 className="text-4xl font-bold mb-4">Become a Sponsor</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                Partner with Lebanese basketball and support the development of our national sport. 
                Gain visibility, engage with our community, and be part of our success story.
              </p>
              <Button size="lg" className="text-lg px-8">
                Support Lebanese Basketball
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Sponsorship Tiers */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Sponsorship Packages</h2>
          <SponsorshipTiers tiers={sponsorshipTiers} />
        </section>

        {/* Contact Form */}
        <section>
          <Card className="max-w-3xl mx-auto">
            <CardContent className="pt-8 pb-8">
              <div className="flex items-center gap-3 mb-6">
                <Mail className="w-8 h-8 text-primary" />
                <h2 className="text-3xl font-bold">Get in Touch</h2>
              </div>
              <p className="text-muted-foreground mb-6">
                Interested in sponsoring Lebanese basketball? Fill out the form below and our team will contact you.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input placeholder="Company Name" required />
                  <Input placeholder="Contact Person" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input type="email" placeholder="Email Address" required />
                  <Input type="tel" placeholder="Phone Number" required />
                </div>
                <Textarea 
                  placeholder="Tell us about your sponsorship interests..." 
                  rows={5}
                  required
                />
                <Button type="submit" size="lg" className="w-full">
                  Submit Inquiry
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Sponsors;
