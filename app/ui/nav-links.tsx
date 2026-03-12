'use client';

import {
  UserGroupIcon,
  HomeIcon,
  MapPinIcon,
  SparklesIcon,
  DocumentDuplicateIcon,
  BuildingOfficeIcon,
  BookOpenIcon,
  ArrowRightCircleIcon,
} from '@heroicons/react/24/outline';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { useEffect, useRef, useState } from 'react';

// Map of links to display in the side navigation.
const links = [
  { name: 'Главное', href: '/erp', icon: MapPinIcon },
  { name: 'Торговля', href: '#', icon: SparklesIcon },
  { name: 'Справочники', href: '#', icon: BookOpenIcon },
  { name: 'Помещения', href: '#', icon: BuildingOfficeIcon }, //premise
  { name: 'Ремонт', href: '#', icon: HomeIcon },
  { name: 'Администрирование', href: '/admin', icon: UserGroupIcon },
  // { name: 'Lesson', href: '/dashboard/lesson', icon: HomeIcon },
];
const subMenu = [
  { mainItem: 'Торговля', name: 'Заказы', href: '/erp/vat-invoices' },
  // { mainItem: 'Продажи', name: 'Счета к получению', href: '/erp/invoices' },
  { mainItem: 'Торговля', name: 'Остатки товаров', href: '/ledger/stock' },
  { mainItem: 'Торговля', name: 'Оборот товаров', href: '/ledger/stock/turns' },
  { mainItem: 'Администрирование', name: 'Пользователи', href: '/admin/users' },
  { mainItem: 'Администрирование', name: 'Организации', href: '/admin/tenants' },
  { mainItem: 'Администрирование', name: 'Разделы', href: '/admin/sections' },
  { mainItem: 'Администрирование', name: 'Роли', href: '/admin/roles' },
  { mainItem: 'Администрирование', name: 'Полномочия', href: '/admin/permissions' },
  { mainItem: 'Справочники', name: 'Юридические лица', href: '/erp/legal-entities' },
  { mainItem: 'Справочники', name: 'Регионы', href: '/erp/regions' },
  { mainItem: 'Справочники', name: 'Товары', href: '/erp/goods' },
  { mainItem: 'Справочники', name: 'Автомобили', href: '/erp/cars' },
  { mainItem: 'Справочники', name: 'Склады', href: '/erp/warehouses' },
  { mainItem: 'Справочники', name: 'Локации', href: '/erp/locations' },
  { mainItem: 'Справочники', name: 'Сотрудники', href: '/erp/persons' },
  { mainItem: 'Справочники', name: 'Объекты', href: '/erp/objects' },
  { mainItem: 'Справочники', name: 'Участки', href: '/erp/units' },
  { mainItem: 'Помещения', name: 'Помещения', href: '/erp/premises' },
  { mainItem: 'Помещения', name: 'Планы обслуживания', href: '/erp/task-schedules' },
  { mainItem: 'Помещения', name: 'Задачи обслуживания', href: '/erp/tasks' },
  { mainItem: 'Ремонт', name: 'АРМ', href: '/repair/arm' },
  { mainItem: 'Ремонт', name: 'Объекты', href: '/repair/objects' },
  { mainItem: 'Ремонт', name: 'Участки', href: '/repair/units' },
  { mainItem: 'Ремонт', name: 'Машины', href: '/repair/machines' },
  { mainItem: 'Ремонт', name: 'Заявки', href: '/repair/claims' },
  { mainItem: 'Ремонт', name: 'Наряд-заказы', href: '/repair/workorders' },
  { mainItem: 'Ремонт', name: 'Запчасти', href: '/repair/parts' },
  { mainItem: 'Ремонт', name: 'Системы', href: '/repair/systems' },
  { mainItem: 'Ремонт', name: 'Работы', href: '/repair/works' },
  { mainItem: 'Ремонт', name: 'Операции', href: '/repair/operations' },
];

export default function NavLinks() {
  const pathname = usePathname();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());
  const [menuPosition, setMenuPosition] = useState<{ top?: number; left?: number; right?: number; bottom?: number }>({});

  // Вычисление позиции меню
  const calculateMenuPosition = (linkName: string) => {
    const buttonRef = buttonRefs.current.get(linkName);
    if (!menuRef.current || !buttonRef) return {};

    const buttonRect = buttonRef.getBoundingClientRect();
    const menuRect = menuRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    const newPosition: { top?: number; left?: number; right?: number; bottom?: number } = {};

    // Для мобильных - меню открывается под кнопкой, выровненное по стороне кнопки
    if (viewportWidth < 768) {
      // Позиционируем под кнопкой
      newPosition.top = buttonRect.bottom;
      
      // Определяем, какая половина экрана занята кнопкой
      const buttonCenter = buttonRect.left + buttonRect.width / 2;
      const viewportCenter = viewportWidth / 2;
      
      if (buttonCenter <= viewportCenter) {
        // Кнопка в левой половине - выравниваем по левому краю кнопки
        newPosition.left = buttonRect.left;
        // Проверяем, не выходит ли меню за правый край
        if (buttonRect.left + menuRect.width > viewportWidth - 8) {
          // Если выходит - прижимаем к правому краю
          newPosition.right = 8;
          newPosition.left = undefined;
        }
      } else {
        // Кнопка в правой половине - выравниваем по правому краю кнопки
        newPosition.right = viewportWidth - buttonRect.right;
        // Проверяем, не выходит ли меню за левый край
        if (buttonRect.right - menuRect.width < 8) {
          // Если выходит - прижимаем к левому краю
          newPosition.left = 8;
          newPosition.right = undefined;
        }
      }
    } else {
      // Для десктопа - меню открывается СПРАВА от кнопки
      // Всегда выравниваем по верху кнопки
      newPosition.top = buttonRect.top;
      newPosition.bottom = undefined;
      
      // Позиционируем справа от кнопки с отступом
      newPosition.left = buttonRect.right + 8;
      newPosition.right = undefined;

      // Проверяем, не выходит ли меню за правый край экрана
      if (buttonRect.right + menuRect.width > viewportWidth - 16) {
        // Если выходит - прижимаем к правому краю
        newPosition.right = 16;
        newPosition.left = undefined;
      }

      // Проверяем, не выходит ли меню за нижний край экрана
      if (buttonRect.top + menuRect.height > viewportHeight - 16) {
        // Если выходит - поднимаем меню, чтобы низ был на уровне низа кнопки
        newPosition.bottom = viewportHeight - buttonRect.bottom;
        newPosition.top = undefined;
      }
    }

    return newPosition;
  };

  // Закрыть подменю при клике вне его области
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setActiveMenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Обновление позиции меню при изменении activeMenu
  useEffect(() => {
    if (activeMenu) {
      // Используем requestAnimationFrame для измерения после рендера
      requestAnimationFrame(() => {
        setMenuPosition(calculateMenuPosition(activeMenu));
      });
    }
  }, [activeMenu]);

  return (
    <>
      {links.map((link) => {
        const LinkIcon = link.icon;
        const hasSubMenu = subMenu.findIndex(obj => obj.mainItem === link.name) !== -1;

        return (
          <div key={link.name} className="relative">
            <Link
              ref={(el) => {
                if (el) buttonRefs.current.set(link.name, el);
                else buttonRefs.current.delete(link.name);
              }}
              key={link.name}
              href={link.href}
              onClick={(e) => {
                // Если есть подменю - предотвращаем переход и открываем подменю
                if (hasSubMenu) {
                  e.preventDefault();
                  setActiveMenu(activeMenu === link.name ? null : link.name);
                }
              }}
              className={clsx(
                'flex h-12 grow items-center justify-center gap-2 rounded-md bg-gray-50 p-3 text-sm font-medium hover:bg-sky-100 hover:text-blue-600 md:flex-none md:justify-start md:p-2 md:px-3',
                {
                  'bg-sky-100 text-blue-600': pathname === link.href,
                },
              )}
            >
              <LinkIcon className="w-6" />
              <p className="hidden md:block">{link.name}</p>
            </Link>

            {/* Submenu */}
            {activeMenu === link.name && hasSubMenu && (
              <div
                ref={menuRef}
                className="fixed z-50 w-48 max-h-[70vh] overflow-auto rounded-md bg-white shadow-lg md:w-48"
                style={menuPosition}
              >
                <ul className="py-2">
                  {subMenu.map((item, index) => (link.name === item.mainItem &&
                    <li key={index}>
                      <Link
                        href={item.href}
                        onClick={() => setActiveMenu(null)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
