// const supabase = require("../config/supabaseClient");

// // Add recipient
// exports.addRecipient = async (capsuleId, email) => {
//   const { error } = await supabase
//     .from("recipients")
//     .insert({
//       capsule_id: capsuleId,
//       email,
//     });

//   if (error) throw error;
// };

// // Get recipients
// exports.getRecipientsByCapsule = async (capsuleId) => {
//   const { data, error } = await supabase
//     .from("recipients")
//     .select("*")
//     .eq("capsule_id", capsuleId);

//   if (error) throw error;

//   return data;

// };
const supabase = require("../config/supabaseClient");

// =======================
// CREATE RECIPIENT
// =======================
exports.createRecipient = async ({ capsule_id, email }) => {
  const { data, error } = await supabase
    .from("recipients")   // table name correct
    .insert([
      {
        capsule_id,
        recipient_email: email,   // MUST match your column name
      },
    ])
    .select()
    .single();

  if (error) {
    console.error("RECIPIENT INSERT ERROR:", error);
    throw error;
  }

  return data;
};

// =======================
// GET RECIPIENTS BY CAPSULE
// =======================
exports.getRecipientsByCapsule = async (capsule_id) => {
  const { data, error } = await supabase
    .from("recipients")
    .select("*")
    .eq("capsule_id", capsule_id);

  if (error) {
    console.error("RECIPIENT FETCH ERROR:", error);
    throw error;
  }

  return data;
};
