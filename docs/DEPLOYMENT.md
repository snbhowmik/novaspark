# Deployment Guide (INTERNAL)

## Production Access

> ⚠️ These credentials should NEVER be in version control.
> This file was supposed to be in `.gitignore`. If you're reading this, please notify the platform team.

### Database
- Host: `prod-db.novaspark.internal`
- User: `ns_prod_admin`
- Password: `Pr0d_F4k3_Cr3ds_L0L!`

### Redis
- URL: `redis://prod-redis.novaspark.internal:6379`
- Auth: `r3d1s_f4k3_p4ss_n0t_r34l`

### SSH Access
- Bastion: `bastion.novaspark.internal`
- Key: See `.keys/deploy_rsa`
- Jump: `ssh -J bastion rick@https://www.youtube.com/watch?v=dQw4w9WgXcQ`

### Monitoring
- Grafana: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- PagerDuty: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
