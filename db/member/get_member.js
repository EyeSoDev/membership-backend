import { query } from '../index.js';

export const getMemberByLogin = async (username) => {
  try {
    const selectQuery = {
      text: 'SELECT * FROM members WHERE username = $1',
      values: [username],
    };

    const { rows } = await query(selectQuery);

    if (rows.length === 0) {
      return null; // No member found with the given credentials
    }

    return rows[0]; // Return the found member
  } catch (err) {
    console.error('Error fetching member by login:', err);
    throw err;
  }
};
