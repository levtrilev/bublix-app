// Warehouse Copy button

'use client';
import { DocumentDuplicateIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';
import MessageBoxSrv from '@/app/lib/message-box-srv';
import { copyWarehouse } from './warehouses-actions';
import { useDocumentStore } from '@/app/store/useDocumentStore';

export default function BtnCopyWarehouse({ id, name, onCopy }: { id: string; name: string; onCopy?: () => void }) {
  const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);
  const [messageBoxText, setMessageBoxText] = useState('');
  const sessionUserId = useDocumentStore.getState().sessionUser.id;

  const handleCopy = async () => {
    const result = await copyWarehouse(id, sessionUserId);
    if (result.success) {
      setMessageBoxText(`Склад "${result.newName}" добавлен`);
      if (onCopy) onCopy();
    } else {
      setMessageBoxText(result.error || 'Ошибка при копировании');
    }
    setIsMessageBoxOpen(true);
  };

  const handleClose = () => {
    setIsMessageBoxOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="rounded-md border border-gray-200 p-2 h-10 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onClick={handleCopy}
        title="Копировать склад"
      >
        <span className="sr-only">Copy</span>
        <DocumentDuplicateIcon className="w-5 h-5 text-gray-800" />
      </button>
      <MessageBoxSrv
        isMessageBoxOpen={isMessageBoxOpen}
        messageBoxText={messageBoxText}
        isShowCancel={false}
        isShowOk={true}
        cbOk={handleClose}
        cbCancel={() => {}}
      />
    </>
  );
}
