
package com.riaziyaar.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.platform.LocalLayoutDirection

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme {
                RiaziYarApp()
            }
        }
    }
}

@Composable
fun RiaziYarApp() {
    CompositionLocalProvider(
        LocalLayoutDirection provides LayoutDirection.Rtl
    ) {
        var number by remember { mutableStateOf("") }
        var result by remember { mutableStateOf("") }

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Text(
                text = "ریاضی‌یار",
                style = MaterialTheme.typography.headlineLarge
            )

            Text(
                text = "آزمایشگاه هوشمند ریاضی",
                style = MaterialTheme.typography.titleMedium
            )

            HorizontalDivider()

            Text(
                text = "ابزار تشخیص اعداد اول",
                style = MaterialTheme.typography.titleLarge
            )

            OutlinedTextField(
                value = number,
                onValueChange = {
                    number = it
                    result = ""
                },
                label = { Text("یک عدد وارد کن") },
                keyboardOptions = KeyboardOptions(
                    keyboardType = KeyboardType.Number
                ),
                modifier = Modifier.fillMaxWidth()
            )

            Button(
                onClick = {
                    val n = number.toLongOrNull()
                    result = when {
                        n == null -> "لطفاً یک عدد معتبر وارد کن."
                        isPrime(n) -> "$n یک عدد اول است."
                        else -> "$n عدد اول نیست."
                    }
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("بررسی عدد")
            }

            if (result.isNotEmpty()) {
                Text(
                    text = result,
                    style = MaterialTheme.typography.titleMedium
                )
            }

            HorizontalDivider()

            Text(
                text = "امکانات ریاضی‌یار",
                style = MaterialTheme.typography.titleLarge
            )

            FeatureCard(
                "بانک سؤالات TIMSS",
                "سؤالات ریاضی و علوم پایه هشتم"
            )

            FeatureCard(
                "آزمایشگاه تعاملی",
                "کشف و تجربه مفاهیم ریاضی"
            )

            FeatureCard(
                "دستیار هوشمند",
                "کمک به یادگیری و حل مسائل"
            )
        }
    }
}

@Composable
fun FeatureCard(title: String, description: String) {
    Card(
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier.padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Text(
                title,
                style = MaterialTheme.typography.titleMedium
            )
            Text(
                description,
                style = MaterialTheme.typography.bodyMedium
            )
        }
    }
}

fun isPrime(n: Long): Boolean {
    if (n < 2) return false
    if (n == 2L) return true
    if (n % 2L == 0L) return false

    var d = 3L
    while (d <= n / d) {
        if (n % d == 0L) return false
        d += 2
    }
    return true
}
