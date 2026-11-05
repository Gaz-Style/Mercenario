import React from 'react';
import { getDiagnosticosAction } from './actions';
import DiagnosticosClient from './DiagnosticosClient';

export const dynamic = 'force-dynamic';

export default async function DiagnosticosAdminPage() {
  const initialLeads = await getDiagnosticosAction();

  return (
    <div className="flex-grow w-full max-w-full overflow-x-hidden h-full flex flex-col">
      <DiagnosticosClient initialLeads={initialLeads} />
    </div>
  );
}

