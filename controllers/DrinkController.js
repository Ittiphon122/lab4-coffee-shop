module.exports = {
    // GET /drinks
    index (req, res) {
        res.send('แสดงรายการเครื่องดื่มทั้งหมด')
    },

    // GET /drink/:id
    show (req, res) {
        res.send('แสดงเครื่องดื่ม ID: ' + req.params.id)
    },

    // POST /drink
    create (req, res) {
        res.send('เพิ่มเครื่องดื่มใหม่: ' + JSON.stringify(req.body))
    },

    // PUT /drink/:id
    update (req, res) {
        res.send(
            'แก้ไขเครื่องดื่ม ID: ' +
            req.params.id +
            ' ข้อมูลใหม่: ' +
            JSON.stringify(req.body)
        )
    },

    // DELETE /drink/:id
    delete (req, res) {
        res.send('ลบเครื่องดื่ม ID: ' + req.params.id)
    }
}
