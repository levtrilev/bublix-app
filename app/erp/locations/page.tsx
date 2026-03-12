// Locations Page

import Pagination from "@/app/ui/pagination";
import Search from "@/app/ui/search";
import { lusitana } from "@/app/ui/fonts";
import { auth, getUser } from "@/auth";
import { getCurrentSections } from "@/app/lib/common-actions";
import { fetchDocUserPermissions } from "@/app/admin/permissions/lib/permissios-actions";
import { checkReadonly } from "@/app/lib/common-utils";
import { fetchLocationsPages } from "./lib/locations-actions";
import { CreateLocation } from "./lib/locations-buttons";
import LocationsTable from "./lib/locations-table";
import NotAuthorized, { isUserAuthorized } from "@/app/lib/not_authorized";

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  //#region unified hooks and variables
  const session = await auth();
  if (!session?.user?.email) {
    return <NotAuthorized />;
  }

  const email = session.user.email;
  const pageUser = await getUser(email);
  if (!pageUser) {
    return <NotAuthorized />;
  }

  const current_sections = await getCurrentSections(email);
  const userPermissions = await fetchDocUserPermissions(pageUser.id, 'locations');
  if (!isUserAuthorized(userPermissions, pageUser)) {
    return <NotAuthorized />;
  }
  const locations = {};
  const readonly_permission = checkReadonly(userPermissions, locations, pageUser.id);
  //#endregion

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchLocationsPages(query, current_sections);

  return (
    <>
      <div className="w-full">
        <div className="flex w-full items-center justify-between">
          <h1 className={`${lusitana.className} text-2xl`}>Локации</h1>
        </div>
        <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
          <Search placeholder="Найти локацию..." />
          <CreateLocation readonly={readonly_permission} />
        </div>

        <LocationsTable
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