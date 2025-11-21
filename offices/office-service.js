import ShortUniqueId from 'short-unique-id';
import * as repo from './office-repo.js'
const uid = new ShortUniqueId({length: 10});

export async function create(office) {
    office.officeCode = uid.rnd();
    const newOffice = await repo.create(office);
    return newOffice;
}