const supabase = require("../config/supabaseClient");

exports.addMilestone = async (milestoneData) => {
  const { data, error } = await supabase
    .from("milestones")
    .insert([milestoneData])
    .select();

  if (error) throw error;
  return data;
};