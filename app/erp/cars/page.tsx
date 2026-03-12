// Cars Page

import Pagination from "@/app/ui/pagination";
import Search from "@/app/ui/search";
import { lusitana } from "@/app/ui/fonts";
import { getCurrentUser } from "@/app/lib/common-actions";
import { checkReadonly } from "@/app/lib/common-utils";
import NotAuthorized, { isUserAuthorized } from "@/app/lib/not_authorized";
import CarsTable from "./lib/cars-table";
import { CreateCar } from "./lib/cars-buttons";
import { fetchCarsPages } from "./lib/cars-actions";

export default async function Page(props: {

  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {
  const { user, userPermissions, current_sections } = await getCurrentUser('cars');
  if (!user) {
    return <h3 className="text-xs font-medium text-gray-400">Вы не авторизованы!</h3>;
  }

  const cars = {};
  const readonly_permission = checkReadonly(userPermissions, cars, user.id);

  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = await fetchCarsPages(query, current_sections);

  return (

    <div className="w-full">
      <div className="flex w-full items-center justify-between">
        <h1 className={`${lusitana.className} text-2xl`}>Автомобили</h1>
      </div>
      <div className="mt-4 flex items-center justify-between gap-2 md:mt-8">
        <Search placeholder="Найти автомобиль..." />
        <CreateCar readonly={readonly_permission} />
      </div>

      <CarsTable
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