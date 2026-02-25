const supabase = require("../config/supabaseClient");

exports.createShareLink = async (shareData) => {
  const { data, error } = await supabase
    .from("share_links")
    .insert([shareData])
    .select();

  if (error) throw error;
  return data;
};

exports.findByToken = async (token) => {
  const { data, error } = await supabase
    .from("share_links")
    .select("*, capsules(*)")
    .eq("token", token)
    .single();

  if (error) throw error;
  return data;
};