const supabase = require("../config/supabaseClient");

exports.createUser = async (fullName, email, hashedPassword) => {
  const { data, error } = await supabase
    .from("users")
    .insert([{ full_name: fullName, email, password: hashedPassword }])
    .select()
    .single();

  if (error) throw error;
  return data;
};

exports.findUserByEmail = async (email) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (error) return null;
  return data;
};