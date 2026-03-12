
// Regions Page

import { fetchRegionsPages } from "./lib/region-actions";
import Pagination from "@/app/ui/pagination";
import RegionsTable from "@/app/erp/regions/lib/regions-table";
import Search from "@/app/ui/search";
import { CreateRegion } from "@/app/erp/regions/lib/region-buttons";
import { lusitana } from "@/app/ui/fonts";
import { getCurrentUser } from "@/app/lib/common-actions";
import { checkReadonly } from "@/app/lib/common-utils";

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const { user, userPermissions, current_sections } = await getCurrentUser('regions');
  if (!user) {
    return <h3 className="text-xs font-medium text-gray-400">Вы не авторизованы!</h3>;
  }

  const regions = {};
  const readonly_permission = checkReadonly(userPermissions, regions, user.id);

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchRegionsPages(query, current_sections);

  // const customers = await fetchCustomers();
  // const regions = await fetchRegionsForm();
  return (
    <>
      {/* <Counter /> */}
      <div className="w-full">
        <div className="flex w-full items-center justify-between">
          <h1 className={`${lusitana.className} text-2xl`}>Регионы</h1>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
          <Search placeholder="Найти регион РФ..." />
          <CreateRegion />
        </div>

        <RegionsTable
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
    </>
  );
}