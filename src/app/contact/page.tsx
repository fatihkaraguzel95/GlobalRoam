import { PageHeader } from '@/components/page-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out with any questions or feedback."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
        <Card>
          <CardHeader>
            <CardTitle>Our Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-lg">
            <div className="flex items-center gap-4">
              <Mail className="h-6 w-6 text-primary" />
              <a href="mailto:contact@globalroam.com" className="hover:underline">
                contact@globalroam.com
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="h-6 w-6 text-primary" />
              <span>(123) 456-7890</span>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1" />
              <span>
                123 Travel Lane
                <br />
                Adventure City, World 54321
              </span>
            </div>
          </CardContent>
        </Card>
        <Card>
           <CardHeader>
            <CardTitle>Send a Message</CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-muted-foreground">This is a placeholder for a contact form. You can add form components here later.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
