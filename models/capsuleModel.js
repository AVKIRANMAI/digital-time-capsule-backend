const supabase = require("../config/supabaseClient");

exports.createCapsule = async (capsuleData) => {
  const { data, error } = await supabase
    .from("capsules")
    .insert([capsuleData])
    .select()
    .single(); // 🔥 VERY IMPORTANT

  if (error) throw error;
  return data; // Now returns object, not array
};
exports.getCapsulesByUser = async (userId) => {
  const { data, error } = await supabase
    .from("capsules")
    .select("*")
    .eq("user_id", userId);

  if (error) throw error;
  return data;
};

exports.findCapsuleById = async (id) => {
  const { data, error } = await supabase
    .from("capsules")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
};

exports.updateCapsule = async (id, updateData) => {
  const { data, error } = await supabase
    .from("capsules")
    .update(updateData)
    .eq("id", id)
    .select();

  if (error) throw error;
  return data;
};

exports.deleteCapsule = async (id) => {
  const { error } = await supabase
    .from("capsules")
    .delete()
    .eq("id", id);

  if (error) throw error;
};