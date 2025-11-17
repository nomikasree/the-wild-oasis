import supabase, { supabaseUrl } from "./supabase";

export async function getCabins() {
  let { data, error } = await supabase.from("cabins").select("*");
  if (error) {
    console.log(error);
    throw new Error("Cabins could not be loaded");
  }

  return data;
}

export async function createEditCabin(newCabin, id) {
  const hasImagePath =
    typeof newCabin.image === "string" &&
    newCabin.image.startsWith(supabaseUrl);

  let imageName, imagePath;

  if (!hasImagePath) {
    const cleanFileName = newCabin.image.name
      .replaceAll("/", "")
      .replaceAll(" ", "-")
      .replace(/[’'"]/g, "")
      .toLowerCase();

    imageName = `${Math.random()}-${cleanFileName}`;
    imagePath = `${supabaseUrl}/storage/v1/object/public/cabin-images/${imageName}`;
  } else {
    imagePath = newCabin.image;
  }

  // 🟢 Create or Update record
  let query = supabase.from("cabins");
  let data, error;

  if (!id) {
    // Create new cabin
    const result = await query
      .insert([{ ...newCabin, image: imagePath }])
      .select(); // use select() not single()
    data = result.data;
    error = result.error;
  } else {
    // Update existing cabin
    const result = await query
      .update({ ...newCabin, image: imagePath })
      .eq("id", id)
      .select();
    data = result.data;
    error = result.error;
  }

  if (error) {
    console.error("Supabase error:", error);
    throw new Error("Cabin could not be created or updated");
  }

  // 🟢 Upload image only if it’s a new file
  if (hasImagePath) return data;
  if (!hasImagePath) {
    const { error: storageError } = await supabase.storage
      .from("cabin-images")
      .upload(imageName, newCabin.image);

    if (storageError) {
      // Rollback created cabin
      if (data && data[0]?.id) {
        await supabase.from("cabins").delete().eq("id", data[0].id);
      }
      console.error("Storage upload error:", storageError);
      throw new Error("Cabin image upload failed; cabin creation rolled back");
    }
  }

  return data;
}

export async function deleteCacbin(id) {
  const { data, error } = await supabase.from("cabins").delete().eq("id", id);
  if (error) {
    console.log(error);
    throw new Error("Cabins could not be deleted");
  }

  return data;
}
