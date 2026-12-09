-- The social studio: owner policies. RLS is on and default-deny; these
-- policies hand the three social tables to the studio allowlist email —
-- the same gate the Studio page enforces client-side. The public sees
-- nothing; the owner runs the whole queue from the browser session.

-- the updated_at keeper
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

drop trigger if exists trg_platform_connections_touch on public.platform_connections;
create trigger trg_platform_connections_touch
  before update on public.platform_connections
  for each row execute function public.touch_updated_at();

drop trigger if exists trg_social_posts_touch on public.social_posts;
create trigger trg_social_posts_touch
  before update on public.social_posts
  for each row execute function public.touch_updated_at();

-- the owner policies (the studio allowlist email, client-enforced too)
create policy "owner manages platform connections"
  on public.platform_connections
  for all to authenticated
  using (auth.jwt() ->> 'email' = 'ss.helixsphereai@gmail.com')
  with check (auth.jwt() ->> 'email' = 'ss.helixsphereai@gmail.com');

create policy "owner manages social posts"
  on public.social_posts
  for all to authenticated
  using (auth.jwt() ->> 'email' = 'ss.helixsphereai@gmail.com')
  with check (auth.jwt() ->> 'email' = 'ss.helixsphereai@gmail.com');

create policy "owner manages social metrics"
  on public.social_metrics
  for all to authenticated
  using (auth.jwt() ->> 'email' = 'ss.helixsphereai@gmail.com')
  with check (auth.jwt() ->> 'email' = 'ss.helixsphereai@gmail.com');
