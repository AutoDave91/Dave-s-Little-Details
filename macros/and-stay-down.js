if (window.autoDisableBloodsplatsActive) {
    ui.notifications.warn("Auto-disable Bloodsplats hook is already active!");
    return;
}

Hooks.on("updateActor", async (actor, changes, options, userId) => {
    if (!game.user.isGM) return;

    const newHP = foundry.utils.getProperty(changes, "system.attributes.hp.value");
    if (newHP === undefined) return;
    if (actor.hasPlayerOwner) return;

    const isDead = newHP <= 0;

    const tokens = actor.isToken ? [actor.token] : actor.getActiveTokens(true).map(t => t.document);
    for (const tokenDoc of tokens) {
        if (!tokenDoc) continue;
        await tokenDoc.update({
            sort: isDead ? -100 : 0
        });
    }
});

window.autoDisableBloodsplatsActive = true;
ui.notifications.info("Auto-disable Bloodsplats hook is now active!");