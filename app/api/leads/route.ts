import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const leadsFilePath = path.join(process.cwd(), 'data', 'leads.json');

export async function GET() {
  try {
    if (!fs.existsSync(leadsFilePath)) {
      return NextResponse.json([]);
    }
    const fileData = fs.readFileSync(leadsFilePath, 'utf8');
    const leads = JSON.parse(fileData || '[]');
    return NextResponse.json(leads);
  } catch (error) {
    console.error('Failed to read leads:', error);
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    let leads = [];

    if (fs.existsSync(leadsFilePath)) {
      const fileData = fs.readFileSync(leadsFilePath, 'utf8');
      leads = JSON.parse(fileData || '[]');
    }

    const newLead = {
      id: `lead-${Date.now()}`,
      ...body,
      status: 'New',
    };

    leads.unshift(newLead);

    fs.writeFileSync(leadsFilePath, JSON.stringify(leads, null, 2));

    return NextResponse.json({ success: true, lead: newLead });
  } catch (error) {
    console.error('Failed to save lead:', error);
    return NextResponse.json({ error: 'Failed to save lead' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const { id, status } = await request.json();
    if (!fs.existsSync(leadsFilePath)) {
      return NextResponse.json({ error: 'Leads file not found' }, { status: 404 });
    }

    const fileData = fs.readFileSync(leadsFilePath, 'utf8');
    let leads = JSON.parse(fileData || '[]');

    leads = leads.map((l: { id: string }) => (l.id === id ? { ...l, status } : l));

    fs.writeFileSync(leadsFilePath, JSON.stringify(leads, null, 2));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to update lead status:', error);
    return NextResponse.json({ error: 'Failed to update lead' }, { status: 500 });
  }
}
