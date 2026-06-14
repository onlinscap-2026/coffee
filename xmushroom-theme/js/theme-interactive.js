/**
 * XMushroom Coffee Theme Frontend Interactivity Orchestrator
 * Fully manages the Apothecary Wellness Profiler and the Aura AI Sommelier
 */

// Initialize lucide icons on load
jQuery(document).ready(function($) {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

/**
 * Quiz State Store
 */
var quizAnswers = {
    routine: '',
    crash: '',
    goal: ''
};

function switchQuizStep(stepId) {
    var stepIds = ['intro', 'q1', 'q2', 'q3', 'results'];
    
    // Hide all steps
    stepIds.forEach(function(s) {
        var el = document.getElementById('quiz-step-' + s);
        if (el) {
            el.classList.add('hidden');
        }
    });

    // Show active step
    var activeEl = document.getElementById('quiz-step-' + stepId);
    if (activeEl) {
        activeEl.classList.remove('hidden');
    }
}

function selectQuizOption(key, value) {
    quizAnswers[key] = value;
    
    // Auto proceed
    if (key === 'routine') {
        switchQuizStep('q2');
    } else if (key === 'crash') {
        switchQuizStep('q3');
    }
}

function selectAndSubmitGoal(goal) {
    quizAnswers.goal = goal;
    
    // Custom results generation
    var protocolTitle = document.getElementById('results-protocol-title');
    var resultsMush = document.getElementById('results-mush');
    var resultsHeadline = document.getElementById('results-headline');

    if (goal === 'High Neuro-Focus') {
        if (protocolTitle) protocolTitle.innerText = "CRITICAL COGNITIVE REBOOT PROTOCOL";
        if (resultsMush) resultsMush.innerText = "Organic Lion's Mane (Hericium erinaceus)";
        if (resultsHeadline) resultsHeadline.innerText = "Accelerated Neuro-Focus Protocol";
    } else if (goal === 'Adrenal Healing & Reset') {
        if (protocolTitle) protocolTitle.innerText = "HOLISTIC CORTISOL PROTECTION MATRIX";
        if (resultsMush) resultsMush.innerText = "Siberian Chaga & Organic Reishi Blend";
        if (resultsHeadline) resultsHeadline.innerText = "Adrenal Soothing & Gastric Shield";
    } else {
        if (protocolTitle) protocolTitle.innerText = "MITOCHONDRIA OXYGEN SURGE ENHANCEMENT";
        if (resultsMush) resultsMush.innerText = "Premium Cordyceps Militaris Ratio";
        if (resultsHeadline) resultsHeadline.innerText = "Active Cellular Stamina Elixir";
    }

    switchQuizStep('results');
    
    // Re-trigger lucide icons inside results
    setTimeout(function() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }, 10);
}

/**
 * Aura AI chatbot drawer controls
 */
function toggleWpAuraDrawer() {
    var drawer = document.getElementById('wp-aura-drawer-root');
    if (drawer) {
        drawer.classList.toggle('hidden');
    }
}

/**
 * Chat bot response dictionary (rule-based intelligence fallback)
 */
function getResponseFromAura(query) {
    query = query.toLowerCase();
    
    if (query.includes('how to brew') || query.includes('brew') || query.includes('make') || query.includes('recipe')) {
        return "To brew the perfect XMushroom Coffee:\n1. Scoop exactly 1 tablespoon (6g) into your favorite morning mug.\n2. Add 8oz boiling water, warm oat milk, or stir directly into smoothies.\n3. Froth for 10 seconds. Experience rich cocoa-roast notes with zero sediments!";
    }
    if (query.includes('jitters') || query.includes('crash') || query.includes('tremor') || query.includes('caffeine')) {
        return "Unlike high-acid regular coffee which causes rapid spikes and high cortisol depletion, XMushroom contains organic Chaga and Reishi adaptogens. These decouple energy release from cortisol spikes, giving you 6 hours of clean focus with ZERO jitters.";
    }
    if (query.includes('chaga') || query.includes('mushroom') || query.includes('ingredients') || query.includes('lions mane')) {
        return "We source 100% USDA Organic adaptogens:\n- Lion's Mane: Enhances neuro-focus and memory.\n- Chaga: Reboots gastric lining and digestion.\n- Cordyceps: Boosts cellular ATP and oxygen absorption.\n- Reishi: Deeply calms adrenal stress curves.";
    }
    if (query.includes('taste') || query.includes('flavor') || query.includes('cocoa')) {
        return "XMushroom tastes incredibly similar to dark roasted Arabica coffee with warm, luxurious organic cocoa undertones. There is absolutely NO earthy or bitter mushroom flavor. It is smooth, full-bodied, and tastes exceptional!";
    }
    if (query.includes('price') || query.includes('cost') || query.includes('buy') || query.includes('shop')) {
        return "Our Original Special Blend is priced at $39.00 (30 servings) for a single purchase, or $31.20 on a recurrent flexible subscription. Plus, use the code XM20 during checkout for an immediate extra 20% off!";
    }
    return "Fascinating query! Our adaptogens are clinically active at 1500mg therapeutic concentrations. Would you like to review how we protect digestive alkalinity or seek a promo code recommendation for checkout?";
}

/**
 * Handle Desktop inline Shortcode query
 */
function handleWpAuraQuery() {
    var input = document.getElementById('wp-aura-user-node');
    if (!input || !input.value.trim()) return;

    var text = input.value;
    input.value = '';

    appendWpMessage('wp-aura-chat-log', 'User', text);
    
    // AI Loading simulation
    var loadingId = appendWpMessage('wp-aura-chat-log', 'Aura', 'Consulting holistic science journals...', true);

    setTimeout(function() {
        var loadingEl = document.getElementById(loadingId);
        if (loadingEl) loadingEl.remove();

        var reply = getResponseFromAura(text);
        appendWpMessage('wp-aura-chat-log', 'Aura', reply);
    }, 800);
}

/**
 * Handle Drawer Shortcode Query
 */
function handleWpAuraDrawerQuery() {
    var input = document.getElementById('wp-aura-drawer-input');
    if (!input || !input.value.trim()) return;

    var text = input.value;
    input.value = '';

    appendWpMessage('wp-aura-drawer-chat-log', 'User', text);
    
    // AI Loading simulation
    var loadingId = appendWpMessage('wp-aura-drawer-chat-log', 'Aura', 'Brewing customized advice...', true);

    setTimeout(function() {
        var loadingEl = document.getElementById(loadingId);
        if (loadingEl) loadingEl.remove();

        var reply = getResponseFromAura(text);
        appendWpMessage('wp-aura-drawer-chat-log', 'Aura', reply);
    }, 700);
}

/**
 * Helper to append messages to conversation block
 */
function appendWpMessage(containerId, role, content, isLoading) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var msgId = 'msg-' + Date.now();
    var outerDiv = document.createElement('div');
    outerDiv.id = msgId;
    outerDiv.className = 'flex gap-2 ' + (role === 'User' ? 'justify-end' : 'justify-start');

    var innerHtml = '';
    if (role !== 'User') {
        innerHtml += '<div class="w-7 h-7 rounded-full bg-[#2D241E] text-white text-[10px] flex items-center justify-center font-bold font-sans shrink-0">A</div>';
    }

    var bubbleBgClass = role === 'User' ? 'bg-[#2A4331] text-white rounded-tr-none' : 'bg-[#F2EDE4] text-[#2D241E] rounded-tl-none border border-[#F2EDE4]';
    innerHtml += '<div class="p-3 rounded-xl text-xs leading-relaxed max-w-[80%] ' + bubbleBgClass + '">';
    
    if (isLoading) {
        innerHtml += '<p class="m-0 italic text-gray-500 animate-pulse">' + content + '</p>';
    } else {
        innerHtml += '<p class="m-0 whitespace-pre-line">' + content + '</p>';
    }
    innerHtml += '</div>';

    outerDiv.innerHTML = innerHtml;
    container.appendChild(outerDiv);
    
    // Scroll lock to bottom
    container.scrollTop = container.scrollHeight;

    return msgId;
}
