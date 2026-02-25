const supabase = require("../config/supabaseClient");

exports.saveMedia = async (mediaData) => {
  const { data, error } = await supabase
    .from("media")
    .insert([mediaData])
    .select();

  if (error) throw error;
  return data;
};