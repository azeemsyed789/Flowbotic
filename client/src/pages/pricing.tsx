import { Check, Zap, DollarSign, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function Pricing() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-foreground mb-4" data-testid="text-pricing-title">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-pricing-subtitle">
          Join our platform with a monthly subscription and start monetizing your n8n workflows. 
          We handle payments and take a small commission only when you earn.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
        {/* Platform Access */}
        <Card className="relative border-2 border-primary shadow-lg">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-primary text-primary-foreground px-4 py-1">
              Platform Access
            </Badge>
          </div>
          <CardHeader className="text-center pt-8">
            <CardTitle className="text-2xl font-bold" data-testid="text-platform-title">
              Monthly Subscription
            </CardTitle>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-4xl font-bold text-foreground" data-testid="text-platform-price">
                $29
              </span>
              <span className="text-muted-foreground">/month</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Everything you need to create and publish apps
            </p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-center" data-testid="feature-unlimited-apps">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Unlimited app creation</span>
              </li>
              <li className="flex items-center" data-testid="feature-app-store">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>App Store publishing</span>
              </li>
              <li className="flex items-center" data-testid="feature-analytics">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Analytics & insights</span>
              </li>
              <li className="flex items-center" data-testid="feature-support">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Priority support</span>
              </li>
              <li className="flex items-center" data-testid="feature-custom-domains">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Custom domains</span>
              </li>
              <li className="flex items-center" data-testid="feature-api-access">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>API access</span>
              </li>
            </ul>
            <Button className="w-full mt-6" size="lg" data-testid="button-subscribe">
              <Zap className="h-4 w-4 mr-2" />
              Start Building Apps
            </Button>
          </CardContent>
        </Card>

        {/* Revenue Share */}
        <Card className="relative border-2 border-green-500 shadow-lg">
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
            <Badge className="bg-green-500 text-white px-4 py-1">
              Revenue Share
            </Badge>
          </div>
          <CardHeader className="text-center pt-8">
            <CardTitle className="text-2xl font-bold" data-testid="text-revenue-title">
              App Store Sales
            </CardTitle>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-4xl font-bold text-foreground" data-testid="text-commission-rate">
                20%
              </span>
              <span className="text-muted-foreground">commission</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Only charged when your apps generate revenue
            </p>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-center" data-testid="feature-payment-processing">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Secure payment processing</span>
              </li>
              <li className="flex items-center" data-testid="feature-automatic-payouts">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Automatic payouts</span>
              </li>
              <li className="flex items-center" data-testid="feature-global-billing">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Global billing support</span>
              </li>
              <li className="flex items-center" data-testid="feature-subscription-management">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Subscription management</span>
              </li>
              <li className="flex items-center" data-testid="feature-revenue-analytics">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Revenue analytics</span>
              </li>
              <li className="flex items-center" data-testid="feature-tax-handling">
                <Check className="h-5 w-5 text-green-500 mr-3" />
                <span>Tax handling</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <p className="text-sm text-green-700 dark:text-green-300 text-center">
                <TrendingUp className="h-4 w-4 inline mr-1" />
                You keep 80% of all app sales
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* How it Works */}
      <div className="max-w-4xl mx-auto mb-16">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-how-it-works">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="h-16 w-16 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Subscribe Monthly</h3>
            <p className="text-muted-foreground">
              Pay $29/month to access the platform and create unlimited apps from your n8n workflows
            </p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Publish & Sell</h3>
            <p className="text-muted-foreground">
              List your apps in our store, set your prices, and start earning from your automation workflows
            </p>
          </div>
          <div className="text-center">
            <div className="h-16 w-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-green-600 dark:text-green-400">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Earn Revenue</h3>
            <p className="text-muted-foreground">
              We handle payments and take 20% commission. You receive 80% of all sales automatically
            </p>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12" data-testid="text-faq">
          Frequently Asked Questions
        </h2>
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">Do I need to pay the monthly fee to use apps?</h3>
              <p className="text-muted-foreground">
                No, the monthly fee is only for creators who want to build and publish apps. Anyone can use published apps from the store.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">How do payouts work?</h3>
              <p className="text-muted-foreground">
                We process payouts automatically every month. You'll receive 80% of your app sales directly to your linked account.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">Can I cancel my subscription anytime?</h3>
              <p className="text-muted-foreground">
                Yes, you can cancel your subscription at any time. Your apps will remain published, but you won't be able to create new ones or edit existing ones.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold mb-2">What payment methods do you accept?</h3>
              <p className="text-muted-foreground">
                We accept all major credit cards, PayPal, and bank transfers for both subscriptions and app purchases.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mt-16">
        <Card className="max-w-2xl mx-auto bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20">
          <CardContent className="pt-8 pb-8">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Building?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of creators who are already monetizing their automation workflows
            </p>
            <Button size="lg" className="mr-4" data-testid="button-get-started">
              <DollarSign className="h-4 w-4 mr-2" />
              Get Started Today
            </Button>
            <Button variant="outline" size="lg" data-testid="button-learn-more">
              Learn More
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}