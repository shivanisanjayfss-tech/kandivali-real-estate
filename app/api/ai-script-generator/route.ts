import { NextRequest, NextResponse } from 'next/server';
import { KANDIVALI_PROJECTS, BROKER_INFO } from '@/data/projects';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { projectId, customTitle, customLocation, customPricing, customBHK, customHighlights } = body;

    let project = KANDIVALI_PROJECTS.find((p) => p.id === projectId);

    const title = project ? project.title : (customTitle || 'Luxury Project');
    const location = project ? project.location : (customLocation || 'Kandivali, Mumbai');
    const pricing = project ? project.startingPrice : (customPricing || '₹ 1 Cr* Onwards');
    const bhk = project ? project.bhkOptions.join(', ') : (customBHK || '1, 2 & 3 BHK');
    const highlights = project ? project.highlights : (customHighlights ? customHighlights.split('\n') : ['Prime Location', 'Luxury Amenities', '0% Brokerage']);
    const developer = project ? project.developer : 'Top Developer';
    const siteUrl = project ? `https://kandivali-real-estate.vercel.app/projects/${project.slug}` : 'https://kandivali-real-estate.vercel.app';
    const videos = project?.videos || [];
    const images = project?.images || [];
    const heroImage = project?.heroImage || '';

    // Generate AI Reel & Ad Script Playbook
    const reelScript = {
      title: `🎬 30-Sec Instagram Reel Script for ${title}`,
      duration: '30 Seconds (9:16 Vertical format)',
      targetAudience: 'Homebuyers, Family Upgraders & Investors looking in Mumbai Western Suburbs',
      musicSuggestion: 'Upbeat luxury synth beat / Chill trending piano (Audio with ↗️ upward arrow icon)',
      videos: videos,
      images: images,
      heroImage: heroImage,
      scenes: [
        {
          timing: '0:00 - 0:05',
          visual: `Grand entrance into ${title} sample flat with warm lighting & high-rise balcony views.`,
          textOverlay: `📍 ${location}\n✨ ${bhk} Luxury Residences`,
          voiceover: `Kya aap ${location} me exclusive ${bhk} dhund rahe hain? Dekhiye ${title} ka ye stunning sample flat!`
        },
        {
          timing: '0:05 - 0:12',
          visual: `Fast transition into master bedroom with wooden flooring & floor-to-ceiling glass window.`,
          textOverlay: `🛏️ Spacious Master Bedroom\n🌇 Skydeck Views`,
          voiceover: `High-rise tower with panoramic green views, walk to Metro station aur top schools nearby.`
        },
        {
          timing: '0:12 - 0:20',
          visual: `Shot of 50+ luxury amenities like infinity pool, grand clubhouse & landscaped gardens.`,
          textOverlay: `🏊 50+ Lifestyle Amenities\n💰 Starting ${pricing}`,
          voiceover: `50+ premium lifestyle amenities ke saath starting price sirf ${pricing}! ${highlights[0] || 'Prime Connectivity'}.`
        },
        {
          timing: '0:20 - 0:30',
          visual: `Exterior tower render with special offer badge + CTA text.`,
          textOverlay: `🎁 Direct Developer Offer\n🚫 0% Brokerage\n🚗 Free Door-to-Door Site Visit Cab`,
          voiceover: `0% Brokerage aur Free VIP Site Visit Cab ke sath! Niche link par click karke aaj hi VIP Site Visit book karein!`
        }
      ]
    };

    const metaAdCopy = {
      title: `📢 Meta (Facebook & Instagram) Paid Ad Copy for ${title}`,
      primaryText: `🏢 ${title} by ${developer}\n📍 ${location}\n\n✨ Project Highlights:\n• ${highlights.slice(0, 4).join('\n• ')}\n\n💰 Configurations: ${bhk}\n💲 Starting Price: ${pricing}\n\n🎁 Direct Developer Offer | 🚫 0% Brokerage\n🚗 Free Door-to-Door Site Visit Cab Available!\n\n📲 Call / WhatsApp ${BROKER_INFO.agentName}: ${BROKER_INFO.phone}`,
      headline: `🚨 ${title} - ${bhk} @ ${pricing} | Free VIP Site Visit Cab Pickup!`,
      description: `MahaRERA Reg: ${BROKER_INFO.reraNumber} | Tap to Get Price Sheet & Floor Plans`,
      targetAudience: `Location: Kandivali, Borivali, Malad, Goregaon, Thane (Radius 10 km) | Age: 28-55 | Interests: Real estate investment, Home loan, Luxury apartments`,
      callToAction: `Learn More / WhatsApp Us`
    };

    const whatsappBroadcast = {
      title: `💬 WhatsApp Broadcast / Customer Follow-Up Template`,
      text: `Namaste! 🙏\n\nLooking for a premium home in ${location}?\n\nHere are the official details for *${title}* by ${developer}:\n\n✨ *Key Highlights*:\n• ${highlights.slice(0, 3).join('\n• ')}\n\n🛋️ *Configurations*: ${bhk}\n💰 *Price*: ${pricing}\n\n📄 *Explore Floor Plans & PDF Brochure*:\n👉 ${siteUrl}\n\n🚗 *Special Offer*: We provide *FREE Door-to-Door Cab Pickup* for Sample Flat Site Visit!\n\n📲 Reply to this message or Call *Vinay Pal*: ${BROKER_INFO.phone}`
    };

    const pinnedComment = {
      title: `📌 Pinned Instagram Reel Comment`,
      text: `📍 ${title} (${location})\n🎁 Direct Developer Offer | 🚫 0% Brokerage\n🚗 Free Door-to-Door Site Visit Cab Available!\n📲 Call / WhatsApp ${BROKER_INFO.agentName}: ${BROKER_INFO.phone}\n🌐 Website Link in Bio: ${siteUrl}`
    };

    return NextResponse.json({
      success: true,
      projectTitle: title,
      reelScript,
      metaAdCopy,
      whatsappBroadcast,
      pinnedComment
    });
  } catch (error) {
    console.error('AI Script Generator Error:', error);
    return NextResponse.json({ error: 'Failed to generate AI script' }, { status: 500 });
  }
}
