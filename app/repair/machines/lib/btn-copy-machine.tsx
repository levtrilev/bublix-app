// btn-copy-machine.tsx
'use client';

import { DocumentDuplicateIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import MessageBoxSrv from '@/app/lib/message-box-srv';
import { copyMachine } from './machines-actions';
import { useDocumentStore } from '@/app/store/useDocumentStore';

export default function BtnCopyMachine({ id, name, onCopy }: { id: string; name: string; onCopy?: () => void }) {
  const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);
  const [messageBoxText, setMessageBoxText] = useState('');
  const sessionUserId = useDocumentStore.getState().sessionUser.id;

  const handleCopy = async () => {
    const result = await copyMachine(id, sessionUserId);
    if (result.success && onCopy) {
      onCopy();
    }
    setMessageBoxText(result.success && result.newName ? `Создана копия: "${result.newName}"` : (result.error || 'Ошибка'));
    setIsMessageBoxOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        title="Копировать"
        className="rounded-md border border-gray-200 p-2 h-10 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <DocumentDuplicateIcon className="w-5 h-5 text-gray-800" />
      </button>
      <MessageBoxSrv
        isMessageBoxOpen={isMessageBoxOpen}
        messageBoxText={messageBoxText}
        isShowCancel={false}
        isShowOk={true}
        cbOk={() => setIsMessageBoxOpen(false)}
        cbCancel={() => {}}
      />
    </>
  );
}
