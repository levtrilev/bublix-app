// LegalEntities Page
import Pagination from "@/app/ui/pagination";
import Search from "@/app/ui/search";
import { lusitana } from "@/app/ui/fonts";
import { getCurrentUser } from "@/app/lib/common-actions";
import { checkReadonly } from "@/app/lib/common-utils";
import { fetchLegalEntitiesPages } from "./lib/legal-entities-actions";
import { CreateLegalEntity } from "./lib/legal-entities-buttons";
import LegalEntitiesTable from "./lib/legal-entities-table";
import NotAuthorized, { isUserAuthorized } from "@/app/lib/not_authorized";

export default async function Page(props: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const { user, userPermissions, current_sections } = await getCurrentUser('legal_entities');
  if (!user) {
    return <h3 className="text-xs font-medium text-gray-400">Вы не авторизованы!</h3>;
  }

  const legalEntities = {};
  const readonly_permission = checkReadonly(userPermissions, legalEntities, user.id);

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchLegalEntitiesPages(query, current_sections);

  return (
    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Юридические лица</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Найти юрлицо..." />
        <CreateLegalEntity readonly={readonly_permission} />
      </div>
      <LegalEntitiesTable
        query={query}
        currentPage={currentPage}
        current_sections={current_sections}
        key={1}
        showDeleteButton={!readonly_permission}
        showCopyButton={!readonly_permission}
      />
      <div className="mt-5 flex w-full justify-center">
        <Pagination totalPages={totalPages} />
      </div>
    </div>
  );
}