'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, Shield, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float-delayed" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-8">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-gray-300">Modern Portfolio Builder</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Build a Stunning Portfolio
            <br />
            <span className="gradient-text">in Minutes</span>
          </h1>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Create beautiful, professional portfolios with our smart resume builder.
            Choose from stunning templates and publish instantly.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link href="/builder">
              <Button size="lg" className="glass-hover glow text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700">
                Start Building
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/templates">
              <Button size="lg" variant="outline" className="glass glass-hover text-lg px-8 py-6">
                View Templates
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                image: 'https://images.pexels.com/photos/8438922/pexels-photo-8438922.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Modern Glass'
              },
              {
                image: 'https://images.pexels.com/photos/7431925/pexels-photo-7431925.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Professional Dark'
              },
              {
                image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600',
                title: 'Creative Bright'
              }
            ].map((preview, index) => (
              <Card
                key={index}
                className="glass glass-hover glow-hover p-4 animate-float cursor-pointer"
                style={{ animationDelay: `${index * 0.5}s` }}
              >
                <div className="aspect-video rounded-lg overflow-hidden mb-3">
                  <img
                    src={preview.image}
                    alt={preview.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-sm text-gray-300 font-medium">{preview.title}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="gradient-text">PortfolioBuilder</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Everything you need to create a stunning portfolio that stands out
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: 'Lightning Fast',
                description: 'Create your portfolio in minutes with our intuitive builder and live preview'
              },
              {
                icon: Shield,
                title: 'Professional Templates',
                description: 'Choose from beautiful, modern templates designed by professionals'
              },
              {
                icon: Download,
                title: 'Export & Share',
                description: 'Download as PDF or publish directly to the web with a single click'
              }
            ].map((feature, index) => (
              <Card key={index} className="glass glass-hover p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mx-auto mb-6 glow">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <Card className="glass p-12">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Build Your <span className="gradient-text">Perfect Portfolio?</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of professionals who trust PortfolioBuilder
            </p>
            <Link href="/builder">
              <Button size="lg" className="glass-hover glow text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700">
                Get Started Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
}
