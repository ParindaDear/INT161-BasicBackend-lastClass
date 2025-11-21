import  * as service from './office-service.js'
export async function createOffice(req, res) {
    const newOffice = await service.create(req.body)
    res.json(newOffice)
}
