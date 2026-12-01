import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// GET /api/pulse
// Keep-alive diario para mantener activo Supabase y telemetría segura para Mercenario Admin
export async function GET(request: Request) {
    const authHeader = request.headers.get("authorization");
    const token = authHeader?.replace("Bearer ", "");
    const userAgent = request.headers.get("user-agent") || "";

    const isVercelCron =
        request.headers.get("x-vercel-cron") === "1" ||
        userAgent.toLowerCase().includes("vercel-cron");
    const vercelCronToken = process.env.CRON_SECRET;

    const isValidToken =
        (token && token === process.env.PULSE_SECRET_TOKEN) ||
        (isVercelCron && (!vercelCronToken || !token || token === vercelCronToken));

    try {
        const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
        const supabaseKey =
            process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey) {
            return NextResponse.json(
                { status: "misconfigured", error: "Missing Supabase env" },
                { status: 500 }
            );
        }

        const supabase = createSupabaseClient(supabaseUrl, supabaseKey);
        const now = new Date();

        // Ping liviano garantizado a Postgres para evitar pausa por inactividad en Supabase Free
        const { error: pingError } = await supabase
            .from("crm_whatsapp_chats")
            .select("id")
            .limit(1);

        if (!isValidToken) {
            return NextResponse.json({
                status: pingError ? "degraded" : "online",
                keep_alive: !pingError,
                timestamp: now.toISOString(),
            });
        }

        const period = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;

        const [
            { count: clientsCount },
            { count: ordersCount },
            { count: messagesCount },
        ] = await Promise.all([
            supabase.from("customers").select("*", { count: "exact", head: true }),
            supabase.from("service_orders").select("*", { count: "exact", head: true }).gte("created_at", `${period}-01`),
            supabase.from("ai_tasks_queue").select("*", { count: "exact", head: true }).gte("created_at", `${period}-01`),
        ]);

        return NextResponse.json({
            status: "online",
            keep_alive: !pingError,
            period,
            timestamp: now.toISOString(),
            metrics: {
                total_clients: clientsCount ?? 0,
                orders_this_month: ordersCount ?? 0,
                ai_tasks_this_month: messagesCount ?? 0,
            },
        });
    } catch (error) {
        console.error("Pulse error:", error);
        return NextResponse.json(
            { status: "degraded", error: "Internal error" },
            { status: 500 }
        );
    }
}
