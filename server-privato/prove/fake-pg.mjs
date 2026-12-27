const sessions = new Map();

function result(rows = []) {
  return { rows, rowCount: rows.length };
}

class Pool {
  async query(sql, params = []) {
    const text = String(sql).replace(/\s+/g, ' ').trim().toLowerCase();

    if (text.startsWith('insert into skooling_sessioni')) {
      if (process.env.SKOOLING_TEST_DB_FAILURE === 'insert') throw new Error('Errore database simulato in inserimento');
      if (!/^[a-f0-9]{64}$/.test(params[0])) throw new Error('La sessione non è arrivata al database come hash SHA-256');
      sessions.set(params[0], { utente: params[1], scade: new Date(params[2]), revocata: null });
      return result([{ utente: params[1] }]);
    }
    if (text.startsWith('select utente, scade from skooling_sessioni')) {
      if (!/^[a-f0-9]{64}$/.test(params[0])) throw new Error('La ricerca sessione non usa un hash SHA-256');
      const session = sessions.get(params[0]);
      if (!session || session.revocata || session.scade <= new Date()) return result();
      return result([{ utente: session.utente, scade: session.scade }]);
    }
    if (text.startsWith('update skooling_sessioni set revocata')) {
      if (process.env.SKOOLING_TEST_DB_FAILURE === 'update') throw new Error('Errore database simulato in revoca');
      if (!/^[a-f0-9]{64}$/.test(params[0])) throw new Error('La revoca sessione non usa un hash SHA-256');
      const session = sessions.get(params[0]);
      if (!session) return result();
      session.revocata = new Date();
      return { rows: [], rowCount: 1 };
    }
    if (text.includes("from utenti where stato = 'attivo'")) return result();
    if (text.startsWith('select data from movimenti')) return result();
    if (text.startsWith('select data from carte')) return result();
    if (text.startsWith('select data from set_extra')) return result();
    return result();
  }

  async end() {}
}

export default { Pool };
