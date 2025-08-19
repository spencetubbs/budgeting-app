if [[ "$1" == "-b" ]];
then
  docker compose -p local_app_db -f docker-compose.local.yml up -d --build --remove-orphans
  docker compose -p local_app_db -f docker-compose.local.yml logs --tail 500 -f
else
  docker compose -p local_app_db -f docker-compose.local.yml up -d --remove-orphans
  docker compose -p local_app_db -f docker-compose.local.yml logs --tail 500 -f
fi
