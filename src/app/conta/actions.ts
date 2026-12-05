'use server';
import { revalidatePath } from 'next/cache';
import { currentUser } from '@/lib/supabase/server';

export async function requestDeletion() {
  const { sb, user } = await currentUser();
  if (!user) return;
  const { data: open } = await sb.from('privacy_requests').select('id').eq('kind', 'delete').eq('status', 'open').maybeSingle();
  if (!open) await sb.from('privacy_requests').insert({ user_id: user.id, kind: 'delete' });
  revalidatePath('/conta');
}

export async function setMarketing(form: FormData) {
  const { sb, user } = await currentUser();
  if (!user) return;
  // grant de coluna: o cliente só consegue mudar full_name e marketing_opt_in
  await sb.from('profiles').update({ marketing_opt_in: form.get('marketing') === 'on' }).eq('id', user.id);
  revalidatePath('/conta');
}
