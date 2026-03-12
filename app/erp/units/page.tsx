// Units Page

import Pagination from "@/app/ui/pagination";
import Search from "@/app/ui/search";
import { lusitana } from "@/app/ui/fonts";
import { getCurrentUser } from "@/app/lib/common-actions";
import { checkReadonly } from "@/app/lib/common-utils";
import NotAuthorized, { isUserAuthorized } from "@/app/lib/not_authorized";
import { fetchUnitsPages } from "./lib/units-actions";
import { CreateUnit } from "./lib/units-buttons";
import UnitsTable from "./lib/units-table";

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const { user, userPermissions, current_sections } = await getCurrentUser('units');
  if (!user) {
    return <h3 className="text-xs font-medium text-gray-400">Вы не авторизованы!</h3>;
  }

  const readonly_permission = checkReadonly(userPermissions, {}, user.id);

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchUnitsPages(query, current_sections);

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Участки</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Найти участок..." />
        <CreateUnit readonly={readonly_permission} />
      </div>

      <UnitsTable
        query={query}
        currentPage={currentPage}
        current_sections={current_sections}
        showDeleteButton={!readonly_permission}
        showCopyButton={!readonly_permission}
      />
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}