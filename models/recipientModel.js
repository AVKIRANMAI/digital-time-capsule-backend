const supabase = require("../config/supabaseClient");

exports.addRecipient = async (recipientData) => {
  const { data, error } = await supabase
    .from("recipients")
    .insert([recipientData])
    .select();

  if (error) throw error;
  return data;
};