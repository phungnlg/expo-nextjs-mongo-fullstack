import { useEffect, useState } from 'react';
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from 'react-native';
import { useStore } from '../src/store';
import { api } from '../src/api';

export default function Home() {
  const auth = useStore((s) => s.auth);
  const setAuth = useStore((s) => s.setAuth);
  const notes = useStore((s) => s.notes);
  const setNotes = useStore((s) => s.setNotes);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (!auth) return;
    api.listNotes().then((r) => {
      if (r.ok) setNotes(r.data);
    });
  }, [auth, setNotes]);

  if (!auth) {
    return (
      <View style={styles.wrap}>
        <Text style={styles.h1}>Sign in</Text>
        <TextInput placeholder="email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
        <TextInput placeholder="password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
        <Pressable
          style={styles.btn}
          onPress={async () => {
            const r = await api.login({ email, password });
            if (r.ok) await setAuth(r.data);
          }}
        >
          <Text style={styles.btnText}>Login</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.wrap}>
      <Text style={styles.h1}>Notes ({notes.length})</Text>
      <TextInput placeholder="title" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder="body" value={body} onChangeText={setBody} style={[styles.input, { height: 80 }]} multiline />
      <Pressable
        style={styles.btn}
        onPress={async () => {
          const r = await api.createNote({ title, body, tags: [] });
          if (r.ok) {
            setNotes([r.data, ...notes]);
            setTitle('');
            setBody('');
          }
        }}
      >
        <Text style={styles.btnText}>Add note</Text>
      </Pressable>

      <FlatList
        data={notes}
        keyExtractor={(n) => n._id}
        renderItem={({ item }) => (
          <View style={styles.note}>
            <Text style={styles.noteTitle}>{item.title}</Text>
            <Text>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, padding: 16, gap: 8 },
  h1: { fontSize: 22, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  btn: { backgroundColor: '#222', padding: 12, borderRadius: 8, alignItems: 'center' },
  btnText: { color: 'white', fontWeight: '600' },
  note: { padding: 12, borderBottomWidth: StyleSheet.hairlineWidth, borderColor: '#ddd' },
  noteTitle: { fontWeight: '600' },
});
