import { query } from '../index.js';

export const insertMember = async (memberData) => {
  const {
    username,
    password,
    type,
    name,
    addressNo,
    villageNo,
    village,
    alley,
    road,
    subdistrict,
    district,
    province,
    zipcode,
    contactTitle,
    contactFirstname,
    contactLastname,
    contactPhonenumber,
    contactEmail,
    contactReferralCode
  } = memberData;

  try {
    const insertQuery = {
      text: `INSERT INTO members 
           (username, password, type, name, address_no, village_no, village, alley, road, subdistrict, district, province, zipcode, contact_title, contact_firstname, contact_lastname, contact_phonenumber, contact_email, contact_referral_code) 
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19) 
           RETURNING *`,
      values: [
        username,
        password,
        type,
        name,
        addressNo,
        villageNo,
        village,
        alley,
        road,
        subdistrict,
        district,
        province,
        zipcode,
        contactTitle,
        contactFirstname,
        contactLastname,
        contactPhonenumber,
        contactEmail,
        contactReferralCode
      ],
    };

    const { rows } = await query(insertQuery);

    return rows[0];
  } catch (err) {
    console.error('Error inserting user:', err);
    throw err;
  }
};
