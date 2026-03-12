// Location Delete button

'use client';
import { TrashIcon } from '@heroicons/react/24/outline';
import { useState, useRef, useCallback } from 'react';
import MessageBoxSrv from '@/app/lib/message-box-srv';
import { deleteLocation } from './locations-actions';

export default function BtnDeleteLocation({ id, name }: { id: string; name: string }) {
  const [isMessageBoxOpen, setIsMessageBoxOpen] = useState(false);
  const [messageBoxText, setMessageBoxText] = useState('');
  const idToDelete = useRef('');

  const askUserForDeleting = useCallback((id: string, name: string) => {
    setIsMessageBoxOpen(true);
    idToDelete.current = id;
    setMessageBoxText(`Локация: ${name}\nУдалить локацию?`);
  }, []);

  const handleOK = async () => {
    try {
      await deleteLocation(idToDelete.current);
      setIsMessageBoxOpen(false);
    } catch (error) {
      setMessageBoxText('Ошибка при удалении: ' + String(error));
      setIsMessageBoxOpen(true);
    }
  };

  const handleCancel = () => {
    setIsMessageBoxOpen(false);
  };

  return (
    <>
      <button
        type="button"
        className="rounded-md border border-gray-200 p-2 h-10 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        onClick={() => askUserForDeleting(id, name)}
      >
        <span className="sr-only">Delete</span>
        <TrashIcon className="w-5 h-5 text-gray-800" />
      </button>
      <MessageBoxSrv
        isMessageBoxOpen={isMessageBoxOpen}
        messageBoxText={messageBoxText}
        isShowCancel={true}
        isShowOk={true}
        cbOk={handleOK}
        cbCancel={handleCancel}
      />
    </>
  );
}