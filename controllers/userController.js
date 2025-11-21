
let users = [
    { id: 1, name: 'Budi', email: 'budi@example.com' },
    { id: 2, name: 'Ani', email: 'ani@example.com' }
];


exports.getAllUsers = (req, res) => {
    
    res.status(200).json({ 
        message: "Data semua pengguna berhasil diambil.", 
        count: users.length, 
        data: users 
    });
};

exports.createUser = (req, res) => {
    
    const newUser = {
        id: users.length + 1,
        name: req.body.name, 
        email: req.body.email
    };

    if (!newUser.name || !newUser.email) {
         return res.status(400).json({ message: "Nama dan email wajib diisi." });
    }

    users.push(newUser);

    
    res.status(201).json({ 
        message: "Pengguna baru berhasil dibuat.", 
        data: newUser 
    });
};


exports.getUserById = (req, res) => {
    
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        // Mengirim status 404 (Not Found)
        return res.status(404).json({ message: `Pengguna dengan ID ${userId} tidak ditemukan.` });
    }

    res.status(200).json({ data: user });
};