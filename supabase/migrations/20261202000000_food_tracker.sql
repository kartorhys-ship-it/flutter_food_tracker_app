create table public.food_tracker_tb (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  "foodDate" text not null check ("foodDate" ~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$'),
  "foodMeal" text not null check ("foodMeal" in ('เช้า', 'กลางวัน', 'เย็น', 'ว่าง')),
  "foodName" text not null check (length(btrim("foodName")) > 0),
  "foodPrice" double precision not null check ("foodPrice" >= 0 and "foodPrice" < 'Infinity'::float8),
  "foodPerson" integer not null check ("foodPerson" > 0),
  "foodImageUrl" text
);

create index food_tracker_owner_created_idx
  on public.food_tracker_tb (owner_id, created_at desc);

alter table public.food_tracker_tb enable row level security;
revoke all on public.food_tracker_tb from anon;
grant select, insert, update, delete on public.food_tracker_tb to authenticated;

create policy "Manage own food entries"
  on public.food_tracker_tb for all to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('food_tracker_bk', 'food_tracker_bk', true, 10485760, array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/heic', 'image/heif']);

create policy "Upload own food photos"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'food_tracker_bk' and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Read own food photo metadata"
  on storage.objects for select to authenticated
  using (
    bucket_id = 'food_tracker_bk' and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Delete own food photos"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'food_tracker_bk' and (storage.foldername(name))[1] = (select auth.uid())::text
  );
