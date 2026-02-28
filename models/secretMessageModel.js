const supabase = require("../config/supabaseClient");

// =======================
// CREATE SECRET MESSAGE
// =======================
exports.createSecretMessage = async ({ capsule_id, message }) => {
  const { data, error } = await supabase
    .from("secret_messages")   // table name correct
    .insert([
      {
        capsule_id,
        secret_text: message,   // ✅ MATCH YOUR COLUMN NAME
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("SECRET MESSAGE INSERT ERROR:", error);
    throw error;
  }

  return data;
};

// =======================
// GET SECRET MESSAGE
// =======================
exports.getSecretMessage = async (capsule_id) => {
  const { data, error } = await supabase
    .from("secret_messages")
    .select("*")
    .eq("capsule_id", capsule_id)
    .single();

  if (error) {
    console.error("SECRET MESSAGE FETCH ERROR:", error);
    throw error;
  }

  return data;
};