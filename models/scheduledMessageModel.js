const supabase = require("../config/supabaseClient");

exports.scheduleMessage = async (messageData) => {
  const { data, error } = await supabase
    .from("scheduled_messages")
    .insert([messageData])
    .select();

  if (error) throw error;
  return data;
};