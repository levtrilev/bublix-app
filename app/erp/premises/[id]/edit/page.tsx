
// LegalEntity Page

import { fetchPremiseForm } from "../../lib/premises-actions";
import { DocUserPermissions, PremiseForm, User } from "@/app/lib/definitions";
import { lusitana } from "@/app/ui/fonts";
import { fetchSectionById, fetchSectionsForm } from "@/app/admin/sections/lib/sections-actions";
import { fetchRegionsForm } from "@/app/erp/regions/lib/region-actions";
import PremiseEditForm from "./premise-edit-form";
import { auth, getUser } from "@/auth";
import { getCurrentSections } from "@/app/lib/common-actions";
import { fetchDocUserPermissions } from "@/app/admin/permissions/lib/permissios-actions";
import DocWrapper from "../../../../lib/doc-wrapper";
import { checkReadonly } from "@/app/lib/common-utils";
import { getThirtyMinutesAgo } from "@/app/lib/date-utils";
import { getFeshRecord, tryLockRecord, unlockRecord } from "@/app/lib/common-actions";
import NotAuthorized, { isUserAuthorized } from "@/app/lib/not_authorized";
import { fetchLegalEntitiesForm } from "@/app/erp/legal-entities/lib/legal-entities-actions";

async function Page(props: { params: Promise<{ id: string }> }) {

    const params = await props.params;
    const id = params.id;

    const session = await auth();
    const session_user = session ? session.user : null;
    const email = session_user ? session_user.email : "";
    const current_sections = await getCurrentSections(email as string);

    const premise: PremiseForm = await fetchPremiseForm(id, current_sections);
    if (!premise) {
        return (<h3 className="text-xs font-medium text-gray-400">Not found! id: {id}</h3>);
    }
    const sections = await fetchSectionsForm(current_sections);
    const regions = await fetchRegionsForm(current_sections);
    const legalEntities = await fetchLegalEntitiesForm(current_sections);
    const tenant_id = (await fetchSectionById(premise.section_id)).tenant_id;
    const user = await getUser(email as string);
    const userPermissions = await fetchDocUserPermissions(user?.id as string, 'premises');

    const pageUser = user ? user : {} as User
    if (!isUserAuthorized(userPermissions, pageUser)) {
        return <NotAuthorized />
    }

    //#region Lock Document
    const readonly_permission = checkReadonly(userPermissions, premise, pageUser.id);

    // Пытаемся захватить документ, если имеем права на изменение
    const thirtyMinutesAgo = getThirtyMinutesAgo();
    const isEditable =
        !readonly_permission &&
        (premise.editing_by_user_id === null ||
            premise.editing_by_user_id === user?.id ||
            (premise.editing_since && new Date(premise.editing_since) < thirtyMinutesAgo));


    let canEdit = false;
    if (isEditable) {
        const lockResult = await tryLockRecord('premises', premise.id, user?.id);
        canEdit = lockResult.isEditable;
    } else {
        canEdit = false;
    }

    // Перечитываем запись после возможного обновления блокировки
    const freshRecord = !readonly_permission && user
        ? await getFeshRecord('premises', premise.id)
        : { editing_by_user_id: '', editing_by_user_email: '', };

    const editingByCurrentUser = freshRecord.editing_by_user_id === user?.id;
    const readonly = readonly_permission ? readonly_permission : !editingByCurrentUser;
    //#endregion

    return (
        <div className="w-full">
            <div className="flex w-full items-center justify-between">
                <h1 className={`${lusitana.className} text-2xl`}>Помещение</h1>
                {readonly && <span className="text-xs font-medium text-gray-400">только чтение для пользователя: {user?.email}</span>}
                {!readonly && <span className="text-xs font-medium text-gray-400">права на изменение для пользователя: {user?.email}</span>}
                {(!readonly_permission && !editingByCurrentUser) && <span className="text-xs font-medium text-gray-400">Редактируется пользователем: {freshRecord.editing_by_user_email}</span>}
            </div>
            <h3 className="text-xs font-medium text-gray-400">id: {id}</h3>
            <DocWrapper
                pageUser={pageUser}
                userSections={sections}
                userPermissions={userPermissions}
                docTenantId={tenant_id}
            >
                <PremiseEditForm
                    premise={premise}
                    readonly={readonly}
                    regions={regions}
                    legalEntities={legalEntities}
                    lockedByUserId={freshRecord.editing_by_user_id}
                    unlockAction={unlockRecord}
                />
            </DocWrapper>
        </div>

    );
}

export default Page;
